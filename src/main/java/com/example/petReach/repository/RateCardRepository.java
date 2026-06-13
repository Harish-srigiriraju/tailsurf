package com.example.petReach.repository;

import com.example.petReach.entity.RateCard;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RateCardRepository extends JpaRepository<RateCard, Long> {
    Optional<RateCard> findByServiceCode(String serviceCode);

}
