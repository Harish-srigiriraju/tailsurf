package com.example.petReach.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

// RateCard.java  (optional table-driven pricing)
@Entity
@Getter
@Setter
public class RateCard {
    @Id
    @GeneratedValue
    private Long id;
    private String serviceCode;         // e.g. WALK_DAY, WALK_NIGHT
    private BigDecimal pricePerHour;
}
