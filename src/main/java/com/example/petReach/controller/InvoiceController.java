package com.example.petReach.controller;

import com.example.petReach.entity.Invoice;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.service.InvoiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/invoices")
@RequiredArgsConstructor
public class InvoiceController {

    private final InvoiceService invoiceService;
    private final UserRepository userRepo;
    private final ScheduleSlotRepository slotRepo;

    /** Return a draft invoice for the given slot IDs. */
    @PostMapping("/preview")
    public ResponseEntity<Invoice> preview(@RequestParam Long userId,@RequestParam List<Long> slotIds
    ) {
        List<ScheduleSlot> slots = slotRepo.findAllById(slotIds);

        if (slots.isEmpty()) {
            return ResponseEntity.badRequest().build();  // Handle case where no slots are found
        }

        Invoice draft = invoiceService.previewInvoice(userId, slots);
        return ResponseEntity.ok(draft);
    }

    /** Lock and send the invoice. */
    @PostMapping("/issue/{id}")
    public ResponseEntity<Invoice> issue(@PathVariable Long id) {
        try {
            Invoice issuedInvoice = invoiceService.issueInvoice(id);
            return ResponseEntity.ok(issuedInvoice);
        } catch (Exception e) {
            return ResponseEntity.status(400).build();  // Handle error in issuing invoice
        }
    }

    /** List invoices for the logged‑in user. */
    @GetMapping
    public ResponseEntity<List<Invoice>> myInvoices() {
        // Get the currently authenticated user's email
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) {
            return ResponseEntity.status(401).build();
        }
        String email = auth.getName();

        UserProfile userProfile = userRepo.findByEmail(email);
        if (userProfile == null) {
            return ResponseEntity.badRequest().build();  // User not found
        }

        List<Invoice> invoices = invoiceService.getUserInvoices(userProfile.getId());
        return ResponseEntity.ok(invoices);
    }

}
