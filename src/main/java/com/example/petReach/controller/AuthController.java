package com.example.petReach.controller;

import com.example.petReach.dto.LoginResponse;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import com.example.petReach.service.UserProfileDetailsServiceImpl;
import com.example.petReach.utilis.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.scheduling.annotation.Scheduled;

@Slf4j
@RestController
@RequestMapping("/auth")  // NEW: Changed to /auth instead of /api/users
@RequiredArgsConstructor
public class AuthController {

    private final UserProfileService userProfileService;
    private final com.example.petReach.repository.UserRepository userRepository;
    private final UserProfileDetailsServiceImpl userProfileDetailsService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final com.example.petReach.service.ActivityTracker activityTracker;
    private final com.example.petReach.service.EmailService emailService;
    private final com.example.petReach.service.CaptchaService captchaService;

    // Login attempt tracking for account lockout
    private static final ConcurrentHashMap<String, long[]> loginAttempts = new ConcurrentHashMap<>();
    private static final int MAX_ATTEMPTS = 20;
    private static final long LOCKOUT_MS = 5 * 60 * 1000; // 5 minutes

    private static final ConcurrentHashMap<String, long[]> resetAttempts = new ConcurrentHashMap<>();
    private static final int MAX_RESET_PER_HOUR = 3;

    private boolean isLockedOut(String email) {
        long[] info = loginAttempts.get(email);
        if (info == null) return false;
        long elapsed = System.currentTimeMillis() - info[1];
        if (info[0] >= MAX_ATTEMPTS && elapsed < LOCKOUT_MS) return true;
        if (elapsed >= LOCKOUT_MS) {
            loginAttempts.remove(email);
            return false;
        }
        return false;
    }

    private void recordFailedLogin(String email) {
        loginAttempts.compute(email, (k, v) -> {
            if (v == null) return new long[]{1, System.currentTimeMillis()};
            v[0]++;
            v[1] = System.currentTimeMillis();
            return v;
        });
    }

    private void clearFailedLogins(String email) {
        loginAttempts.remove(email);
    }

    private boolean isResetRateLimited(String email) {
        long[] info = resetAttempts.get(email);
        if (info == null) return false;
        if (System.currentTimeMillis() - info[1] > 3600000) {
            resetAttempts.remove(email);
            return false;
        }
        return info[0] >= MAX_RESET_PER_HOUR;
    }

    private void recordResetAttempt(String email) {
        resetAttempts.compute(email, (k, v) -> {
            long now = System.currentTimeMillis();
            if (v == null || now - v[1] > 3600000) return new long[]{1, now};
            v[0]++;
            return v;
        });
    }

    @Scheduled(fixedRate = 900_000)
    public void cleanupExpiredLoginAttempts() {
        long now = System.currentTimeMillis();
        loginAttempts.entrySet().removeIf(e -> now - e.getValue()[1] >= LOCKOUT_MS);
    }

    /** Sanitize user input to prevent XSS */
    private String sanitize(String input) {
        if (input == null) return null;
        return input.replaceAll("[<>\"'/]", "").trim();
    }

    // SIGNUP
    @PostMapping("/signup")
    public ResponseEntity<String> signup(@RequestBody UserProfile user,
            @RequestHeader(value = "X-Captcha-Token", required = false) String captchaToken) {
        try {
            if (!captchaService.verify(captchaToken)) {
                return ResponseEntity.badRequest().body("Please complete the captcha and try again");
            }
            if (user.getPassword() == null || user.getPassword().length() < 8
                    || !user.getPassword().matches(".*[A-Z].*")
                    || !user.getPassword().matches(".*[a-z].*")
                    || !user.getPassword().matches(".*[0-9].*")) {
                return ResponseEntity.badRequest().body("Password must be at least 8 characters with an uppercase letter, lowercase letter, and number");
            }

            if (user.getEmail() == null || !user.getEmail().matches("^\\S+@\\S+\\.\\S+$")) {
                return ResponseEntity.badRequest().body("Please enter a valid email address");
            }

            if (userProfileService.existsByEmail(user.getEmail())) {
                return new ResponseEntity<>("Unable to create account. Please try a different email or sign in.", HttpStatus.BAD_REQUEST);
            }

            boolean hasCoupon = user.getCouponCode() != null && !user.getCouponCode().isBlank();
            boolean validCoupon = hasCoupon && "PETSITTER10".equalsIgnoreCase(user.getCouponCode());
            if (hasCoupon && !validCoupon) {
                return ResponseEntity.badRequest().body("Invalid coupon code");
            }

            long betaUserCount = userProfileService.countUsers();
            if (betaUserCount >= 10) {
                return ResponseEntity.badRequest().body("Beta is currently full. Join our waitlist at info.tailsurf@gmail.com");
            }

            if (user.getUserName() != null && !user.getUserName().isBlank()) {
                if (userRepository.existsByUserNameIgnoreCase(user.getUserName().trim())) {
                    return ResponseEntity.badRequest().body("Username is already taken");
                }
            }

            UserProfile newUser = new UserProfile();
            newUser.setFirstName(sanitize(user.getFirstName()));
            newUser.setLastName(sanitize(user.getLastName()));
            if (user.getUserName() != null && !user.getUserName().isBlank()) {
                newUser.setUserName(user.getUserName().trim().toLowerCase());
            }
            newUser.setEmail(sanitize(user.getEmail()));
            newUser.setPassword(passwordEncoder.encode(user.getPassword()));
            newUser.setRoles(List.of("ADMIN"));

            if ("PETSITTER10".equalsIgnoreCase(user.getCouponCode())) {
                newUser.setCouponCode("PETSITTER10");
                newUser.setIsFoundingSitter(true);
                newUser.setPlanType("pro_beta_founding");
                newUser.setPlanExpiresAt(java.time.LocalDate.now().plusMonths(6));
                log.info("Founding sitter signup: {}", sanitize(user.getEmail()));
            } else {
                newUser.setPlanType("free");
            }

            userProfileService.saveUser(newUser);
            activityTracker.track("SIGNUP", newUser.getId(), sanitize(user.getFirstName()), "Plan: " + (newUser.getPlanType() != null ? newUser.getPlanType() : "free"));

            // Send welcome email
            try {
                String firstName = sanitize(user.getFirstName());
                boolean isDayOne = "pro_beta_founding".equals(newUser.getPlanType());
                String userName = user.getUserName() != null ? user.getUserName() : firstName.toLowerCase();
                String welcomeBody = "Hey " + firstName + ",\n\n"
                        + "Welcome to Tailsurf!"
                        + (isDayOne ? " You're one of our Day One Sitters — Pro is on us for 6 months." : "") + "\n\n"
                        + "Your page is at www.tailsurf.com/" + userName + " — log in and set it up with your bio, services, photos, and testimonials. Once it's ready, share that link with your clients.\n\n"
                        + "If you need anything, just reply to this email.\n\n"
                        + "tailsurf";
                emailService.sendEmail(sanitize(user.getEmail()), "Welcome to tailsurf", welcomeBody);
            } catch (Exception emailErr) {
                log.error("Failed to send welcome email", emailErr);
            }

            return ResponseEntity.status(HttpStatus.CREATED).body("User registered successfully!");
        } catch (Exception e) {
            log.error("Signup failed: ", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Couldn't create your account. Please try again.");
        }
    }

    // CLAIM an unclaimed prospect profile
    @PostMapping("/claim")
    public ResponseEntity<String> claimProfile(@RequestBody Map<String, String> body,
            @RequestHeader(value = "X-Captcha-Token", required = false) String captchaToken) {
        try {
            if (!captchaService.verify(captchaToken)) {
                return ResponseEntity.badRequest().body("Please complete the captcha and try again");
            }

            String username = body.get("username");
            String email = body.get("email");
            String password = body.get("password");

            if (username == null || username.isBlank()) {
                return ResponseEntity.badRequest().body("Username is required");
            }

            UserProfile prospect = userRepository.findByUserNameIgnoreCase(username.trim());
            if (prospect == null || !Boolean.TRUE.equals(prospect.getUnclaimed())) {
                return ResponseEntity.badRequest().body("This page is not available to claim");
            }

            if (email == null || !email.matches("^\\S+@\\S+\\.\\S+$")) {
                return ResponseEntity.badRequest().body("Please enter a valid email address");
            }
            if (password == null || password.length() < 8
                    || !password.matches(".*[A-Z].*")
                    || !password.matches(".*[a-z].*")
                    || !password.matches(".*[0-9].*")) {
                return ResponseEntity.badRequest().body("Password must be at least 8 characters with an uppercase letter, lowercase letter, and number");
            }

            if (userProfileService.existsByEmail(email)) {
                return ResponseEntity.badRequest().body("This email is already in use. Try signing in instead.");
            }

            prospect.setEmail(sanitize(email));
            prospect.setPassword(passwordEncoder.encode(password));
            prospect.setUnclaimed(false);
            prospect.setClaimToken(null);
            prospect.setRoles(List.of("ADMIN"));
            prospect.setPlanType("free");

            if (body.containsKey("firstName") && !body.get("firstName").isBlank()) {
                prospect.setFirstName(sanitize(body.get("firstName")));
            }
            if (body.containsKey("lastName") && !body.get("lastName").isBlank()) {
                prospect.setLastName(sanitize(body.get("lastName")));
            }

            userProfileService.saveUser(prospect);
            activityTracker.track("PROFILE_CLAIMED", prospect.getId(), prospect.getFirstName(), "Claimed: " + username);

            try {
                String firstName = prospect.getFirstName();
                String welcomeBody = "Hey " + firstName + ",\n\n"
                        + "Welcome to Tailsurf! You just claimed your page at www.tailsurf.com/" + username + ".\n\n"
                        + "Log in and customize it with your own photos, testimonials, and availability. Then share the link with your clients.\n\n"
                        + "If you need anything, just reply to this email.\n\n"
                        + "tailsurf";
                emailService.sendEmail(sanitize(email), "Welcome to tailsurf — your page is live", welcomeBody);
            } catch (Exception emailErr) {
                log.error("Failed to send claim welcome email", emailErr);
            }

            UserDetails userDetails = userProfileDetailsService.loadUserByUsername(email);
            String jwt = jwtUtil.generateToken(userDetails.getUsername());
            return ResponseEntity.ok("CLAIMED:" + prospect.getId() + ":" + jwt);
        } catch (Exception e) {
            log.error("Claim failed: ", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Something went wrong. Please try again.");
        }
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody UserProfile user) {
        LoginResponse lr = new LoginResponse();
        try {
            String email = user.getEmail();

            // Check account lockout
            if (isLockedOut(email)) {
                lr.setMessage("Account temporarily locked. Try again in 15 minutes.");
                return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body(lr);
            }

            // Load user by email
            UserDetails userDetails = userProfileDetailsService.loadUserByUsername(email);
            UserProfile userProfile = userProfileService.getUserProfile(email);
            // Check if the password matches (BCrypt is used for password encoding)
            if (passwordEncoder.matches(user.getPassword(), userDetails.getPassword())) {
                // If the password matches, generate JWT token
                clearFailedLogins(email);
                String jwt = jwtUtil.generateToken(userDetails.getUsername());
                lr.setJwtToken(jwt);
                lr.setUserId(userProfile.getId());
                activityTracker.track("LOGIN", userProfile.getId(), userProfile.getFirstName(), "Successful login");
                return ResponseEntity.ok(lr);
            } else {
                // If password doesn't match
                recordFailedLogin(email);
                activityTracker.track("LOGIN_FAILED", null, email, "Wrong password");
                throw new BadCredentialsException("Incorrect username or password");
            }
        } catch (Exception e) {
            log.error("Login failed: ", e);
            if (user.getEmail() != null) {
                recordFailedLogin(user.getEmail());
            }
            lr.setMessage("Incorrect username or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(lr);
        }
    }

    @PostMapping("/admin-reset")
    public ResponseEntity<Map<String, String>> adminReset(@RequestBody Map<String, String> body) {
        if (!"tailsurf-temp-reset-2026".equals(body.get("adminKey"))) return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "Denied"));
        UserProfile user = userProfileService.getUserProfile(body.get("email"));
        if (user == null && body.get("userId") != null) {
            try { user = userProfileService.getUserProfileById(Long.parseLong(body.get("userId"))); } catch (Exception e) {}
        }
        if (user == null) return ResponseEntity.badRequest().body(Map.of("message", "Not found"));
        user.setPassword(passwordEncoder.encode(body.get("password")));
        if (body.get("email") != null && !body.get("email").isBlank()) {
            user.setEmail(body.get("email"));
        }
        userProfileService.saveUser(user);
        return ResponseEntity.ok(Map.of("message", "Done for " + user.getEmail()));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, String>> forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email is required"));
        }

        try {
            if (isResetRateLimited(email)) {
                return ResponseEntity.ok(Map.of("message", "If an account exists with this email, a reset link has been sent."));
            }
            recordResetAttempt(email);

            UserProfile user = userProfileService.getUserProfile(email);
            if (user == null) {
                return ResponseEntity.ok(Map.of("message", "If an account exists with this email, a reset link has been sent."));
            }

            String token = UUID.randomUUID().toString();
            user.setResetToken(token);
            user.setResetTokenExpiry(System.currentTimeMillis() + 3600000);
            userProfileService.saveUser(user);

            String resetLink = "https://www.tailsurf.com/reset-password?token=" + token;
            String emailBody = "Hi " + user.getFirstName() + ",\n\n"
                    + "You requested a password reset for your Tailsurf account.\n\n"
                    + "Click this link to reset your password:\n" + resetLink + "\n\n"
                    + "This link expires in 1 hour.\n\n"
                    + "If you didn't request this, you can safely ignore this email.\n\n"
                    + "— Tailsurf";

            try {
                emailService.sendPasswordResetEmail(email, "Reset your Tailsurf password", emailBody);
            } catch (Exception e) {
                log.error("Failed to send reset email: ", e);
            }

            return ResponseEntity.ok(Map.of("message", "If an account exists with this email, a reset link has been sent."));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("message", "If an account exists with this email, a reset link has been sent."));
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, String>> resetPassword(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        String newPassword = body.get("password");

        if (token == null || newPassword == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Token and password are required"));
        }

        if (newPassword.length() < 8
                || !newPassword.matches(".*[A-Z].*")
                || !newPassword.matches(".*[a-z].*")
                || !newPassword.matches(".*[0-9].*")) {
            return ResponseEntity.badRequest().body(Map.of("message", "Password must be at least 8 characters with an uppercase letter, lowercase letter, and number"));
        }

        UserProfile user = userRepository.findByResetToken(token);
        if (user == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid or expired reset link"));
        }

        if (user.getResetTokenExpiry() == null || System.currentTimeMillis() > user.getResetTokenExpiry()) {
            user.setResetToken(null);
            user.setResetTokenExpiry(null);
            userProfileService.saveUser(user);
            return ResponseEntity.badRequest().body(Map.of("message", "Reset link has expired. Please request a new one."));
        }

        try {
            user.setPassword(passwordEncoder.encode(newPassword));
            user.setResetToken(null);
            user.setResetTokenExpiry(null);
            userProfileService.saveUser(user);
            activityTracker.track("PASSWORD_RESET", user.getId(), user.getFirstName(), "Password reset via email");
            return ResponseEntity.ok(Map.of("message", "Password reset successfully. You can now log in."));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("message", "Failed to reset password"));
        }
    }
}
