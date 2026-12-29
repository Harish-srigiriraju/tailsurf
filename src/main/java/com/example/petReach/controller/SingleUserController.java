package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.service.S3Service;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class SingleUserController {
    private final UserProfileService userProfileService;
    private final UserRepository userRepository;
    private final S3Service s3Service;

    @GetMapping("/{id}")
    public ResponseEntity<?> getUserProfile(@PathVariable String id) {
        UserProfile u;
        try {
            Long numericId = Long.parseLong(id);
            u = userProfileService.getUserProfileById(numericId);
        } catch (NumberFormatException e) {
            u = userRepository.findByUserNameIgnoreCase(id);
        }
        if (u == null) return ResponseEntity.notFound().build();

        Map<String, Object> pub = new LinkedHashMap<>();
        pub.put("id", u.getId());
        pub.put("userName", u.getUserName());
        pub.put("firstName", u.getFirstName());
        pub.put("lastName", u.getLastName());
        pub.put("profilePhoto", u.getProfilePhoto());
        pub.put("profilePhotoUrl", resolveImageUrl(u.getProfilePhoto()));
        pub.put("bio", u.getBio());
        pub.put("city", u.getCity());
        pub.put("state", u.getState());
        pub.put("zipCode", u.getZipCode());
        pub.put("serviceCatalog", u.getServiceCatalog());
        pub.put("photoGallery", u.getPhotoGallery());
        pub.put("photoGalleryUrls", resolveGalleryUrls(u.getPhotoGallery()));
        pub.put("testimonials", u.getTestimonials());
        pub.put("socialMediaUrls", u.getSocialMediaUrls());
        pub.put("availability", u.getAvailability());
        pub.put("profileViews", u.getProfileViews());
        pub.put("planType", u.getPlanType());
        pub.put("isFoundingSitter", u.getIsFoundingSitter());
        pub.put("unclaimed", u.getUnclaimed());
        return ResponseEntity.ok(pub);
    }

    private String resolveImageUrl(String key) {
        if (key == null || key.isBlank()) return null;
        if (key.startsWith("/") || key.startsWith("http")) return key;
        try { return s3Service.generatePresignedUrl(key); }
        catch (Exception e) { return null; }
    }

    private List<String> resolveGalleryUrls(List<String> keys) {
        if (keys == null || keys.isEmpty()) return List.of();
        List<String> urls = new ArrayList<>();
        for (String key : keys) {
            String url = resolveImageUrl(key);
            if (url != null) urls.add(url);
        }
        return urls;
    }

    @GetMapping("/check-username")
    public Map<String, Object> checkUsername(@RequestParam String username) {
        if (username == null || username.isBlank() || username.length() > 50) {
            return Map.of("taken", false, "username", username != null ? username : "");
        }
        boolean taken = userRepository.existsByUserNameIgnoreCase(username.trim());
        return Map.of("taken", taken, "username", username);
    }
}
