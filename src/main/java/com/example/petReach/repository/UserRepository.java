package com.example.petReach.repository;

import com.example.petReach.entity.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<UserProfile, Long> {
//    UserProfile findByUserName(String username);
    UserProfile findByEmail(String email);
    Boolean existsByEmail(String email);
//    void deleteByUserName(String username);
}
