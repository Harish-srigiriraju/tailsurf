package com.example.petReach.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

// Invoice.java
@Entity
@Getter @Setter @NoArgsConstructor
@AllArgsConstructor
@Table(name = "invoice", indexes = {
    @Index(name = "idx_invoice_user_profile_id", columnList = "user_profile_id")
})
public class Invoice {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_profile_id", nullable = false)
    private Long userProfileId;

    private String invoiceNumber;
    private LocalDate invoiceDate;

    @Enumerated(EnumType.STRING)
    private Status status = Status.DRAFT;

    private BigDecimal subTotal;
    private BigDecimal tax;
    private BigDecimal total;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "invoiceId") // Use this to link the invoice with invoice lines by their invoiceId
    @JsonManagedReference  // Managed side of the relationship
    private List<InvoiceLine> lines = new ArrayList<>();

    public enum Status { DRAFT, ISSUED, PAID, CANCELLED }
    public enum PricingType { THIRTY_MIN, HOURLY, DAY,NIGHT }
}
