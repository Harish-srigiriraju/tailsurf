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

    // SIGNUP
    @PostMapping("/signup")
    public ResponseEntity<String> signup(@RequestBody UserProfile user) {
        try {
            if (userProfileService.existsByEmail(user.getEmail())) {
                return new ResponseEntity<>("Email already in use", HttpStatus.BAD_REQUEST);
            }

            UserProfile newUser = new UserProfile();
            newUser.setFirstName(user.getFirstName());
            newUser.setLastName(user.getLastName());
            newUser.setEmail(user.getEmail());
            newUser.setPassword(passwordEncoder.encode(user.getPassword()));
            newUser.setRoles(List.of("ADMIN"));

            // Handle beta coupon code
            if ("PETSITTER10".equalsIgnoreCase(user.getCouponCode())) {
                newUser.setCouponCode("PETSITTER10");
                newUser.setIsFoundingSitter(true);
                newUser.setPlanType("pro_beta_founding");
                log.info("Founding sitter signup: {}", user.getEmail());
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
            // Load user by email
            UserDetails userDetails = userProfileDetailsService.loadUserByUsername(user.getEmail());
            UserProfile userProfile = userProfileService.getUserProfile(user.getEmail());
            // Check if the password matches (assuming BCrypt is used for password encoding)
            if (passwordEncoder.matches(user.getPassword(), userDetails.getPassword())) {
                // If the password matches, generate JWT token
                String jwt = jwtUtil.generateToken(userDetails.getUsername());
                lr.setJwtToken(jwt);
                lr.setUserId(userProfile.getId());
                return ResponseEntity.ok(lr);
            } else {
                // If password doesn't match
                throw new BadCredentialsException("Incorrect username or password");
            }
        } catch (Exception e) {
            log.error("Login failed: ", e);
            lr.setMessage("Incorrect username or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(lr);
        }
    }

}
