package com.example.petReach.repository;

import com.example.petReach.entity.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface UserRepository extends JpaRepository<UserProfile, Long> {
    UserProfile findByEmail(String email);
    Boolean existsByEmail(String email);
    Boolean existsByUserNameIgnoreCase(String userName);
    UserProfile findByUserNameIgnoreCase(String userName);

    @Query("SELECT CASE WHEN COUNT(u) > 0 THEN true ELSE false END FROM UserProfile u WHERE LOWER(REPLACE(u.firstName, ' ', '')) = :normalized")
    boolean existsByFirstNameIgnoreCaseNormalized(@Param("normalized") String normalized);

    UserProfile findByResetToken(String resetToken);
    UserProfile findByStripeCustomerId(String stripeCustomerId);
}
