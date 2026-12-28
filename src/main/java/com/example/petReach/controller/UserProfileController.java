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
    private final com.example.petReach.service.EmailService emailService;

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
        UserProfile updated = userProfileService.updateUser(id, user);

        try {
            String name = user.getFirstName() != null ? user.getFirstName() : "there";
            String expiryDate = user.getPlanExpiresAt() != null
                ? user.getPlanExpiresAt().toString() : "the end of your billing period";
            emailService.sendEmail(user.getEmail(),
                "Tailsurf Pro — Downgrade confirmed",
                "Hi " + name + ",\n\n"
                + "Your Tailsurf Pro downgrade has been confirmed.\n\n"
                + "Your Pro features will remain active until " + expiryDate + ". "
                + "After that, your account will switch to the Free plan.\n\n"
                + "What you'll keep on Free:\n"
                + "- Your profile page\n"
                + "- Services and pricing list\n"
                + "- Contact form\n\n"
                + "What you'll lose:\n"
                + "- Request calendar\n"
                + "- Invoicing\n"
                + "- Analytics\n"
                + "- Unlimited photos\n\n"
                + "Changed your mind? You can re-upgrade anytime at www.tailsurf.com/dashboard/settings\n\n"
                + "The Tailsurf Team");
        } catch (Exception e) {
            log.error("Failed to send downgrade email", e);
        }

        return ResponseEntity.ok(updated);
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
