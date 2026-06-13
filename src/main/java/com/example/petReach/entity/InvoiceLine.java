package com.example.petReach.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

// InvoiceLine.java
@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
 public class InvoiceLine {

    @Id @GeneratedValue
    private Long id;

    private Long invoiceId;
    private Long slotId;          // slot that generated this line

    private String description;         // e.g. "Dog‑walking (2 h)"
    private BigDecimal unitPrice;       // ₹ per hour
    private BigDecimal quantity;        // hours (BigDecimal to keep 0.5 h etc.)
    private BigDecimal amount;          // unitPrice × quantity
}
