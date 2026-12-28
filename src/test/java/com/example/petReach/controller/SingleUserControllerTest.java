package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.service.S3Service;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SingleUserControllerTest {

    @Mock private UserProfileService userProfileService;
    @Mock private UserRepository userRepository;
    @Mock private S3Service s3Service;

    @InjectMocks private SingleUserController controller;

    @Test
    @DisplayName("returns profile by numeric ID")
    void returnsProfileByNumericId() {
        UserProfile user = new UserProfile();
        user.setId(1L);
        user.setFirstName("Sarah");
        user.setLastName("Reel");
        user.setCity("NYC");
        when(userProfileService.getUserProfileById(1L)).thenReturn(user);

        var response = controller.getUserProfile("1");
        assertEquals(HttpStatus.OK, response.getStatusCode());
        @SuppressWarnings("unchecked")
        Map<String, Object> body = (Map<String, Object>) response.getBody();
        assertEquals("Sarah", body.get("firstName"));
    }

    @Test
    @DisplayName("returns profile by username (case-insensitive)")
    void returnsProfileByUsername() {
        UserProfile user = new UserProfile();
        user.setId(2L);
        user.setUserName("sarahreel");
        user.setFirstName("Sarah");
        when(userRepository.findByUserNameIgnoreCase("sarahreel")).thenReturn(user);

        var response = controller.getUserProfile("sarahreel");
        assertEquals(HttpStatus.OK, response.getStatusCode());
    }

    @Test
    @DisplayName("returns 404 for non-existent user")
    void returns404ForUnknownUser() {
        when(userRepository.findByUserNameIgnoreCase("nobody")).thenReturn(null);

        var response = controller.getUserProfile("nobody");
        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
    }

    @Test
    @DisplayName("excludes sensitive fields from public profile")
    void excludesSensitiveFields() {
        UserProfile user = new UserProfile();
        user.setId(1L);
        user.setFirstName("Sarah");
        user.setEmail("sarah@secret.com");
        user.setPassword("hashed");
        when(userProfileService.getUserProfileById(1L)).thenReturn(user);

        var response = controller.getUserProfile("1");
        @SuppressWarnings("unchecked")
        Map<String, Object> body = (Map<String, Object>) response.getBody();
        assertFalse(body.containsKey("email"));
        assertFalse(body.containsKey("password"));
        assertFalse(body.containsKey("phone"));
        assertFalse(body.containsKey("zipCode"));
    }

    @Test
    @DisplayName("includes pre-signed profile photo URL")
    void includesProfilePhotoUrl() {
        UserProfile user = new UserProfile();
        user.setId(1L);
        user.setFirstName("Sarah");
        user.setProfilePhoto("uuid_photo.jpg");
        when(userProfileService.getUserProfileById(1L)).thenReturn(user);
        when(s3Service.generatePresignedUrl("uuid_photo.jpg")).thenReturn("https://s3/presigned");

        var response = controller.getUserProfile("1");
        @SuppressWarnings("unchecked")
        Map<String, Object> body = (Map<String, Object>) response.getBody();
        assertEquals("https://s3/presigned", body.get("profilePhotoUrl"));
    }

    @Test
    @DisplayName("includes pre-signed gallery URLs")
    void includesGalleryUrls() {
        UserProfile user = new UserProfile();
        user.setId(1L);
        user.setFirstName("Sarah");
        user.setPhotoGallery(List.of("img1.jpg", "img2.jpg"));
        when(userProfileService.getUserProfileById(1L)).thenReturn(user);
        when(s3Service.generatePresignedUrl("img1.jpg")).thenReturn("https://s3/img1");
        when(s3Service.generatePresignedUrl("img2.jpg")).thenReturn("https://s3/img2");

        var response = controller.getUserProfile("1");
        @SuppressWarnings("unchecked")
        Map<String, Object> body = (Map<String, Object>) response.getBody();
        @SuppressWarnings("unchecked")
        List<String> urls = (List<String>) body.get("photoGalleryUrls");
        assertEquals(2, urls.size());
    }

    @Test
    @DisplayName("handles S3 failure gracefully for profile photo")
    void handlesS3FailureForPhoto() {
        UserProfile user = new UserProfile();
        user.setId(1L);
        user.setFirstName("Sarah");
        user.setProfilePhoto("broken.jpg");
        when(userProfileService.getUserProfileById(1L)).thenReturn(user);
        when(s3Service.generatePresignedUrl("broken.jpg")).thenThrow(new RuntimeException("S3 down"));

        var response = controller.getUserProfile("1");
        assertEquals(HttpStatus.OK, response.getStatusCode());
        @SuppressWarnings("unchecked")
        Map<String, Object> body = (Map<String, Object>) response.getBody();
        assertNull(body.get("profilePhotoUrl"));
    }

    @Test
    @DisplayName("check-username returns taken=true for existing username")
    void checkUsernameTaken() {
        when(userRepository.existsByUserNameIgnoreCase("sarahreel")).thenReturn(true);
        Map<String, Object> result = controller.checkUsername("sarahreel");
        assertEquals(true, result.get("taken"));
    }

    @Test
    @DisplayName("check-username returns taken=false for available username")
    void checkUsernameAvailable() {
        when(userRepository.existsByUserNameIgnoreCase("newuser")).thenReturn(false);
        Map<String, Object> result = controller.checkUsername("newuser");
        assertEquals(false, result.get("taken"));
    }

    @Test
    @DisplayName("check-username handles null/blank/long inputs")
    void checkUsernameEdgeCases() {
        Map<String, Object> r1 = controller.checkUsername(null);
        assertEquals(false, r1.get("taken"));

        Map<String, Object> r2 = controller.checkUsername("");
        assertEquals(false, r2.get("taken"));

        Map<String, Object> r3 = controller.checkUsername("a".repeat(100));
        assertEquals(false, r3.get("taken"));
    }
}
