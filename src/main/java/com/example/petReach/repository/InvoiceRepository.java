package com.example.petReach.repository;

import com.example.petReach.entity.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    List<Invoice> findByUserProfileId(Long userId);

    void deleteByUserProfileId(Long userProfileId);
}
