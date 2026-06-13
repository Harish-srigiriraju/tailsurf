package com.example.petReach.entity;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ServiceItem {

    private String serviceName;
    private BigDecimal price;
    private String priceType; // THIRTY_MIN, HOURLY, DAY,NIGHT

}
