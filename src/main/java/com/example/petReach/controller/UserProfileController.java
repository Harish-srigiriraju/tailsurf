package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class UserProfileController {

    private final UserProfileService userProfileService;

    // ✅ Get all users
    @GetMapping
    public List<UserProfile> getAllUsers() {
        return userProfileService.getAllUsers();
    }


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

    // Cancel pro plan — downgrade to free
    @PostMapping("/{id}/cancel-plan")
    public UserProfile cancelPlan(@PathVariable Long id) {
        UserProfile user = userProfileService.findByIdUserProfile(id);
        user.setPlanType("free");
        user.setIsFoundingSitter(false);
        return userProfileService.updateUser(id, user);
    }
}
