package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class SingleUserController {
    private final UserProfileService userProfileService;

    // ✅ Get user with Id
    @GetMapping("/{id}")
    public UserProfile getUserProfile(@PathVariable Long id) {
        return userProfileService.getUserProfileById(id);
    }
}
