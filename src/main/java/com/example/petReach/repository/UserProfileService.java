package com.example.petReach.repository;

import com.example.petReach.entity.UserProfile;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface UserProfileService {
    UserProfile saveUser(UserProfile userProfile);
    @Query("SELECT * FROM UserProfile") // JPQL query
    List<UserProfile> getAllUsers();
    UserProfile getUserProfileById(Long id);
    UserProfile updateUser(Long id, UserProfile userProfile);
    UserProfile getUserProfile(String email);
    boolean existsByEmail(String email);
    long countUsers();
    void deleteUser(Long id);
    UserProfile findByIdUserProfile(Long id);
    UserProfile findByStripeCustomerId(String stripeCustomerId);
}
