package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.service.ActivityTracker;
import com.example.petReach.service.EmailService;
import com.example.petReach.service.UserProfileDetailsServiceImpl;
import com.example.petReach.utilis.JwtUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Collections;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthControllerTest {

    @Mock private UserProfileService userProfileService;
    @Mock private UserRepository userRepository;
    @Mock private UserProfileDetailsServiceImpl userProfileDetailsService;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private AuthenticationManager authenticationManager;
    @Mock private JwtUtil jwtUtil;
    @Mock private ActivityTracker activityTracker;
    @Mock private EmailService emailService;
    @Mock private com.example.petReach.service.CaptchaService captchaService;

    @InjectMocks private AuthController authController;

    @org.junit.jupiter.api.BeforeEach
    void setUp() {
        org.mockito.Mockito.lenient().when(captchaService.verify(org.mockito.ArgumentMatchers.anyString())).thenReturn(true);
    }

    @Nested
    @DisplayName("Signup")
    class SignupTests {

        @Test
        @DisplayName("rejects null password")
        void rejectsNullPassword() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword(null);

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
            assertTrue(response.getBody().contains("Password must be"));
        }

        @Test
        @DisplayName("rejects password shorter than 8 characters")
        void rejectsShortPassword() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("Ab1");

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        }

        @Test
        @DisplayName("rejects password without uppercase")
        void rejectsNoUppercase() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("abcdefg1");

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        }

        @Test
        @DisplayName("rejects password without lowercase")
        void rejectsNoLowercase() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("ABCDEFG1");

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        }

        @Test
        @DisplayName("rejects password without number")
        void rejectsNoNumber() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("Abcdefgh");

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        }

        @Test
        @DisplayName("rejects null email")
        void rejectsNullEmail() {
            UserProfile user = new UserProfile();
            user.setEmail(null);
            user.setPassword("ValidPass1");

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
            assertTrue(response.getBody().contains("valid email"));
        }

        @Test
        @DisplayName("rejects invalid email format")
        void rejectsInvalidEmail() {
            UserProfile user = new UserProfile();
            user.setEmail("notanemail");
            user.setPassword("ValidPass1");

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        }

        @Test
        @DisplayName("rejects duplicate email")
        void rejectsDuplicateEmail() {
            UserProfile user = new UserProfile();
            user.setEmail("existing@test.com");
            user.setPassword("ValidPass1");
            when(userProfileService.existsByEmail("existing@test.com")).thenReturn(true);

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
            assertTrue(response.getBody().contains("already in use"));
        }

        @Test
        @DisplayName("rejects missing coupon code")
        void rejectsMissingCoupon() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("ValidPass1");
            user.setCouponCode(null);
            when(userProfileService.existsByEmail(any())).thenReturn(false);

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
            assertTrue(response.getBody().contains("coupon code"));
        }

        @Test
        @DisplayName("rejects invalid coupon code")
        void rejectsInvalidCoupon() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("ValidPass1");
            user.setCouponCode("WRONG");
            when(userProfileService.existsByEmail(any())).thenReturn(false);

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        }

        @Test
        @DisplayName("rejects when beta is full (10 users)")
        void rejectsBetaFull() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("ValidPass1");
            user.setFirstName("Test");
            user.setLastName("User");
            user.setCouponCode("PETSITTER10");
            when(userProfileService.existsByEmail(any())).thenReturn(false);
            when(userProfileService.countUsers()).thenReturn(10L);

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
            assertTrue(response.getBody().contains("full"));
        }

        @Test
        @DisplayName("rejects duplicate username")
        void rejectsDuplicateUsername() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("ValidPass1");
            user.setFirstName("Test");
            user.setLastName("User");
            user.setCouponCode("PETSITTER10");
            user.setUserName("taken");
            when(userProfileService.existsByEmail(any())).thenReturn(false);
            when(userProfileService.countUsers()).thenReturn(5L);
            when(userRepository.existsByUserNameIgnoreCase("taken")).thenReturn(true);

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
            assertTrue(response.getBody().contains("already taken"));
        }

        @Test
        @DisplayName("successful signup with valid data")
        void successfulSignup() {
            UserProfile user = new UserProfile();
            user.setEmail("new@test.com");
            user.setPassword("ValidPass1");
            user.setFirstName("Jane");
            user.setLastName("Doe");
            user.setCouponCode("PETSITTER10");
            when(userProfileService.existsByEmail(any())).thenReturn(false);
            when(userProfileService.countUsers()).thenReturn(5L);
            when(passwordEncoder.encode(any())).thenReturn("encoded");

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.CREATED, response.getStatusCode());
            verify(userProfileService).saveUser(any(UserProfile.class));
            verify(emailService).sendEmail(anyString(), anyString(), anyString());
        }

        @Test
        @DisplayName("coupon code is case-insensitive")
        void couponCaseInsensitive() {
            UserProfile user = new UserProfile();
            user.setEmail("new@test.com");
            user.setPassword("ValidPass1");
            user.setFirstName("Jane");
            user.setLastName("Doe");
            user.setCouponCode("petsitter10");
            when(userProfileService.existsByEmail(any())).thenReturn(false);
            when(userProfileService.countUsers()).thenReturn(5L);
            when(passwordEncoder.encode(any())).thenReturn("encoded");

            ResponseEntity<String> response = authController.signup(user, "test-token");
            assertEquals(HttpStatus.CREATED, response.getStatusCode());
        }
    }

    @Nested
    @DisplayName("Login")
    class LoginTests {

        @Test
        @DisplayName("successful login returns JWT and userId")
        void successfulLogin() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("ValidPass1");

            UserProfile dbUser = new UserProfile();
            dbUser.setId(1L);
            dbUser.setFirstName("Test");

            UserDetails userDetails = User.builder()
                    .username("test@test.com")
                    .password("encoded")
                    .authorities(Collections.emptyList())
                    .build();

            when(userProfileDetailsService.loadUserByUsername("test@test.com")).thenReturn(userDetails);
            when(userProfileService.getUserProfile("test@test.com")).thenReturn(dbUser);
            when(passwordEncoder.matches("ValidPass1", "encoded")).thenReturn(true);
            when(jwtUtil.generateToken("test@test.com")).thenReturn("jwt-token");

            var response = authController.login(user);
            assertEquals(HttpStatus.OK, response.getStatusCode());
            assertEquals("jwt-token", response.getBody().getJwtToken());
            assertEquals(1L, response.getBody().getUserId());
        }

        @Test
        @DisplayName("wrong password returns 401")
        void wrongPassword() {
            UserProfile user = new UserProfile();
            user.setEmail("test@test.com");
            user.setPassword("WrongPass1");

            UserDetails userDetails = User.builder()
                    .username("test@test.com")
                    .password("encoded")
                    .authorities(Collections.emptyList())
                    .build();

            when(userProfileDetailsService.loadUserByUsername("test@test.com")).thenReturn(userDetails);
            when(userProfileService.getUserProfile("test@test.com")).thenReturn(new UserProfile());
            when(passwordEncoder.matches("WrongPass1", "encoded")).thenReturn(false);

            var response = authController.login(user);
            assertEquals(HttpStatus.UNAUTHORIZED, response.getStatusCode());
        }
    }

    @Nested
    @DisplayName("Password Reset")
    class PasswordResetTests {

        @Test
        @DisplayName("forgot password with missing email returns 400")
        void forgotPasswordMissingEmail() {
            var response = authController.forgotPassword(Map.of());
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        }

        @Test
        @DisplayName("forgot password with non-existent email returns 200 (no leak)")
        void forgotPasswordUnknownEmail() {
            when(userProfileService.getUserProfile("unknown@test.com")).thenReturn(null);
            var response = authController.forgotPassword(Map.of("email", "unknown@test.com"));
            assertEquals(HttpStatus.OK, response.getStatusCode());
            verify(emailService, never()).sendPasswordResetEmail(any(), any(), any());
        }

        @Test
        @DisplayName("forgot password with valid email sends reset email")
        void forgotPasswordValidEmail() {
            UserProfile user = new UserProfile();
            user.setId(1L);
            user.setEmail("test@test.com");
            user.setFirstName("Test");
            when(userProfileService.getUserProfile("test@test.com")).thenReturn(user);

            var response = authController.forgotPassword(Map.of("email", "test@test.com"));
            assertEquals(HttpStatus.OK, response.getStatusCode());
            verify(userProfileService).saveUser(any());
            verify(emailService).sendPasswordResetEmail(eq("test@test.com"), any(), any());
        }

        @Test
        @DisplayName("reset password with invalid token returns 400")
        void resetPasswordInvalidToken() {
            when(userRepository.findByResetToken("bad-token")).thenReturn(null);
            var response = authController.resetPassword(Map.of("token", "bad-token", "password", "NewPass123"));
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        }

        @Test
        @DisplayName("reset password with expired token returns 400")
        void resetPasswordExpiredToken() {
            UserProfile user = new UserProfile();
            user.setResetToken("expired-token");
            user.setResetTokenExpiry(System.currentTimeMillis() - 10000);
            when(userRepository.findByResetToken("expired-token")).thenReturn(user);

            var response = authController.resetPassword(Map.of("token", "expired-token", "password", "NewPass123"));
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
            assertTrue(response.getBody().get("message").contains("expired"));
        }

        @Test
        @DisplayName("reset password with weak password returns 400")
        void resetPasswordWeakPassword() {
            var response = authController.resetPassword(Map.of("token", "valid", "password", "weak"));
            assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        }

        @Test
        @DisplayName("successful password reset clears token")
        void successfulReset() {
            UserProfile user = new UserProfile();
            user.setId(1L);
            user.setFirstName("Test");
            user.setResetToken("valid-token");
            user.setResetTokenExpiry(System.currentTimeMillis() + 3600000);
            when(userRepository.findByResetToken("valid-token")).thenReturn(user);
            when(passwordEncoder.encode("NewPass123")).thenReturn("encoded");

            var response = authController.resetPassword(Map.of("token", "valid-token", "password", "NewPass123"));
            assertEquals(HttpStatus.OK, response.getStatusCode());
            assertNull(user.getResetToken());
            assertNull(user.getResetTokenExpiry());
        }
    }
}
