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

    // Login attempt tracking for account lockout
    private static final ConcurrentHashMap<String, long[]> loginAttempts = new ConcurrentHashMap<>();
    private static final int MAX_ATTEMPTS = 5;
    private static final long LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

    private boolean isLockedOut(String email) {
        long[] info = loginAttempts.get(email);
        if (info == null) return false;
        if (info[0] >= MAX_ATTEMPTS && System.currentTimeMillis() - info[1] < LOCKOUT_MS) return true;
        if (System.currentTimeMillis() - info[1] >= LOCKOUT_MS) {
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
    public ResponseEntity<String> signup(@RequestBody UserProfile user) {
        try {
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
                return new ResponseEntity<>("Email already in use", HttpStatus.BAD_REQUEST);
            }

            if (user.getCouponCode() == null || !"PETSITTER10".equalsIgnoreCase(user.getCouponCode())) {
                return ResponseEntity.badRequest().body("A valid coupon code is required to sign up during beta");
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

            // Handle beta coupon code
            if ("PETSITTER10".equalsIgnoreCase(user.getCouponCode())) {
                newUser.setCouponCode("PETSITTER10");
                newUser.setIsFoundingSitter(true);
                newUser.setPlanType("pro_beta_founding");
                newUser.setPlanExpiresAt(java.time.LocalDate.now().plusMonths(6));
                log.info("Founding sitter signup: {}", sanitize(user.getEmail()));
            }

            userProfileService.saveUser(newUser);
            activityTracker.track("SIGNUP", newUser.getId(), sanitize(user.getFirstName()), "Plan: " + (newUser.getPlanType() != null ? newUser.getPlanType() : "free"));

            // Send welcome email
            try {
                String firstName = sanitize(user.getFirstName());
                boolean isDayOne = "pro_beta_founding".equals(newUser.getPlanType());
                String userName = user.getUsername() != null ? user.getUsername() : firstName.toLowerCase();
                String welcomeBody = "Hi " + firstName + "!\n\n"
                        + "Welcome to Tailsurf!\n\n"
                        + (isDayOne ? "You're one of our Day One Sitters — thank you for being an early supporter! You have full Pro access free for 6 months.\n\n" : "")
                        + "Here's how to get started:\n\n"
                        + "1. Log in at www.tailsurf.com\n"
                        + "2. Set up your page — add your bio, services, photos, and testimonials\n"
                        + "3. Set your availability on the request calendar\n"
                        + "4. Share your page link with clients\n\n"
                        + "Your page: www.tailsurf.com/" + userName + "\n\n"
                        + "Need help? Reply to this email or contact info.tailsurf@gmail.com\n\n"
                        + "Happy pet sitting!\n"
                        + "The Tailsurf Team";
                emailService.sendEmail(sanitize(user.getEmail()), "Welcome to Tailsurf! 🐾", welcomeBody);
            } catch (Exception emailErr) {
                log.error("Failed to send welcome email", emailErr);
            }

            return ResponseEntity.status(HttpStatus.CREATED).body("User registered successfully!");
        } catch (Exception e) {
            log.error("Signup failed: ", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Signup failed!");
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

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, String>> forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email is required"));
        }

        try {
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
