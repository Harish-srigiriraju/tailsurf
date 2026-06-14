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
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@RestController
@RequestMapping("/auth")  // NEW: Changed to /auth instead of /api/users
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserProfileService userProfileService;
    private final UserProfileDetailsServiceImpl userProfileDetailsService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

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

    /** Sanitize user input to prevent XSS */
    private String sanitize(String input) {
        if (input == null) return null;
        return input.replaceAll("[<>\"'/]", "").trim();
    }

    // SIGNUP
    @PostMapping("/signup")
    public ResponseEntity<String> signup(@RequestBody UserProfile user) {
        try {
            // Password minimum requirements
            if (user.getPassword() == null || user.getPassword().length() < 8) {
                return ResponseEntity.badRequest().body("Password must be at least 8 characters");
            }

            if (userProfileService.existsByEmail(user.getEmail())) {
                return new ResponseEntity<>("Email already in use", HttpStatus.BAD_REQUEST);
            }

            UserProfile newUser = new UserProfile();
            newUser.setFirstName(sanitize(user.getFirstName()));
            newUser.setLastName(sanitize(user.getLastName()));
            newUser.setEmail(sanitize(user.getEmail()));
            newUser.setPassword(passwordEncoder.encode(user.getPassword()));
            newUser.setRoles(List.of("ADMIN"));

            // Handle beta coupon code
            if ("PETSITTER10".equalsIgnoreCase(user.getCouponCode())) {
                newUser.setCouponCode("PETSITTER10");
                newUser.setIsFoundingSitter(true);
                newUser.setPlanType("pro_beta_founding");
                log.info("Founding sitter signup: {}", sanitize(user.getEmail()));
            }

            userProfileService.saveUser(newUser);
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
                return ResponseEntity.ok(lr);
            } else {
                // If password doesn't match
                recordFailedLogin(email);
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

}
