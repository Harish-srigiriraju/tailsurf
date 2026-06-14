package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class UserProfileController {

    private final UserProfileService userProfileService;

    // Disabled — exposes entire user database. Re-enable with proper admin auth if needed.
    // @GetMapping
    // public List<UserProfile> getAllUsers() {
    //     return userProfileService.getAllUsers();
    // }


    // ✅ Update user by ID
    @PutMapping("/{id}")
    public UserProfile updateUser(@PathVariable Long id, @RequestBody UserProfile updatedUserProfile) {
        return userProfileService.updateUser(id, updatedUserProfile);
    }

    // ✅ Delete user by ID
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userProfileService.deleteUser(id);
    }

    // Cancel pro plan — schedule downgrade at end of billing period
    @PostMapping("/{id}/cancel-plan")
    public UserProfile cancelPlan(@PathVariable Long id) {
        UserProfile user = userProfileService.findByIdUserProfile(id);
        user.setPlanCancelled(true);
        // Founding sitters get 6 months from signup; regular pro gets end of current month
        if (user.getPlanExpiresAt() == null) {
            user.setPlanExpiresAt(LocalDate.now().plusMonths(1));
        }
        return userProfileService.updateUser(id, user);
    }

    // Check and enforce plan expiry
    @GetMapping("/{id}/check-plan")
    public UserProfile checkPlan(@PathVariable Long id) {
        UserProfile user = userProfileService.findByIdUserProfile(id);
        if (user.getPlanCancelled() != null && user.getPlanCancelled()
                && user.getPlanExpiresAt() != null
                && LocalDate.now().isAfter(user.getPlanExpiresAt())) {
            user.setPlanType("free");
            user.setPlanCancelled(false);
            user.setPlanExpiresAt(null);
            user.setIsFoundingSitter(false);
            return userProfileService.updateUser(id, user);
        }
        return user;
    }
}
