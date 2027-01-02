package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.entity.testimonials;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.service.CaptchaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/review")
public class ReviewController {

    private final UserRepository userRepo;
    private final CaptchaService captchaService;

    public ReviewController(UserRepository userRepo, CaptchaService captchaService) {
        this.userRepo = userRepo;
        this.captchaService = captchaService;
    }

    private String sanitize(String input) {
        if (input == null) return null;
        return input.replaceAll("[<>\"']", "").trim();
    }

    @GetMapping("/{username}")
    public ResponseEntity<?> getReviewPage(@PathVariable String username) {
        UserProfile sitter = userRepo.findByUserName(username.toLowerCase());
        if (sitter == null) return ResponseEntity.status(404).body("Sitter not found");

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("firstName", sitter.getFirstName());
        result.put("lastName", sitter.getLastName());
        result.put("userName", sitter.getUserName());
        result.put("profilePhoto", sitter.getProfilePhoto());
        result.put("reviewPreference", sitter.getReviewPreference());
        result.put("googleReviewUrl", sitter.getGoogleReviewUrl());
        return ResponseEntity.ok(result);
    }

    @PostMapping("/{username}")
    public ResponseEntity<?> submitReview(@PathVariable String username,
                                           @RequestBody Map<String, String> body,
                                           @RequestHeader(value = "X-Captcha-Token", required = false) String captchaToken) {
        if (!captchaService.verify(captchaToken)) {
            return ResponseEntity.badRequest().body("Please complete the captcha");
        }

        UserProfile sitter = userRepo.findByUserName(username.toLowerCase());
        if (sitter == null) return ResponseEntity.status(404).body("Sitter not found");

        String reviewerName = sanitize(body.get("name"));
        String reviewText = sanitize(body.get("review"));

        if (reviewerName == null || reviewerName.isBlank() || reviewText == null || reviewText.isBlank()) {
            return ResponseEntity.badRequest().body("Name and review are required");
        }

        if (reviewText.length() > 1000) {
            return ResponseEntity.badRequest().body("Review must be under 1000 characters");
        }

        testimonials t = new testimonials();
        t.setCustomerName(reviewerName);
        t.setTestimonial(reviewText);

        if (sitter.getTestimonials() == null) {
            sitter.setTestimonials(new java.util.ArrayList<>());
        }
        sitter.getTestimonials().add(t);
        userRepo.save(sitter);

        return ResponseEntity.ok("Review submitted. Thank you!");
    }
}
