package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@Slf4j
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserProfileController {

    private final UserProfileService userProfileService;

    private boolean isOwner(Long id) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) return false;
        UserProfile user = userProfileService.getUserProfile(auth.getName());
        return user != null && user.getId().equals(id);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getUser(@PathVariable Long id) {
        if (!isOwner(id)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        return ResponseEntity.ok(userProfileService.findByIdUserProfile(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody UserProfile updatedUserProfile) {
        if (!isOwner(id)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        return ResponseEntity.ok(userProfileService.updateUser(id, updatedUserProfile));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        if (!isOwner(id)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        userProfileService.deleteUser(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/cancel-plan")
    public ResponseEntity<?> cancelPlan(@PathVariable Long id) {
        if (!isOwner(id)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        UserProfile user = userProfileService.findByIdUserProfile(id);
        user.setPlanCancelled(true);
        if (user.getPlanExpiresAt() == null) {
            user.setPlanExpiresAt(LocalDate.now().plusMonths(1));
        }
        return ResponseEntity.ok(userProfileService.updateUser(id, user));
    }

    @GetMapping("/{id}/check-plan")
    public ResponseEntity<?> checkPlan(@PathVariable Long id) {
        if (!isOwner(id)) return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        UserProfile user = userProfileService.findByIdUserProfile(id);
        boolean updated = false;
        if (user.getIsFoundingSitter() != null && user.getIsFoundingSitter()
                && user.getPlanExpiresAt() == null) {
            user.setPlanExpiresAt(LocalDate.now().plusMonths(6));
            updated = true;
        }
        if (user.getPlanCancelled() != null && user.getPlanCancelled()
                && user.getPlanExpiresAt() != null
                && LocalDate.now().isAfter(user.getPlanExpiresAt())) {
            user.setPlanType("free");
            user.setPlanCancelled(false);
            user.setPlanExpiresAt(null);
            user.setIsFoundingSitter(false);
            updated = true;
        }
        if (updated) {
            return ResponseEntity.ok(userProfileService.updateUser(id, user));
        }
        return ResponseEntity.ok(user);
    }
}
