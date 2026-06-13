package com.example.petReach.service;

import com.example.petReach.entity.*;
import com.example.petReach.repository.InvoiceRepository;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Duration;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InvoiceService {

    private final InvoiceRepository invoiceRepo;
    private final ScheduleSlotRepository slotRepo;
    private final UserRepository userRepo;

    /** Generate (or regenerate) a DRAFT invoice for the given slots. */
    @Transactional
    public Invoice previewInvoice(Long userId, List<ScheduleSlot> slots) {
        Invoice invoice = new Invoice();
        invoice.setUserProfileId(userId);
        invoice.setInvoiceDate(LocalDate.now());

        BigDecimal subTotal = BigDecimal.ZERO;
        UserProfile userProfile = userRepo.getReferenceById(userId);

        for (ScheduleSlot slot : slots) {
            Duration duration = Duration.between(slot.getStartTime(), slot.getEndTime());
            long totalMinutes = duration.toMinutes();
            BigDecimal totalHours = BigDecimal.valueOf(totalMinutes).divide(BigDecimal.valueOf(60), 2, RoundingMode.HALF_UP);

            String serviceName = slot.getServiceType();  // e.g., "Pet Sitting"
            String pricingType = slot.getPricingType();  // e.g., "THIRTY_MIN", "HOURLY", etc.

            // Find matching service by name and priceType
            ServiceItem matchedService = userProfile.getServiceCatalog().stream()
                    .filter(s -> s.getServiceName().equalsIgnoreCase(serviceName)
                            && s.getPriceType().equalsIgnoreCase(pricingType))
                    .findFirst()
                    .orElseThrow(() -> new IllegalStateException("No service found for: " + serviceName + " with pricing type: " + pricingType));

            BigDecimal unitPrice = matchedService.getPrice();
            BigDecimal quantity;
            String priceLabel;

            switch (pricingType.toUpperCase()) {
                case "THIRTY_MIN":
                    quantity = BigDecimal.valueOf(totalMinutes).divide(BigDecimal.valueOf(30), 0, RoundingMode.UP);
                    priceLabel = quantity + " x 30 Min";
                    break;
                case "HOURLY":
                    quantity = totalHours;
                    priceLabel = totalHours + " Hour(s)";
                    break;
                case "DAY":
                    long days = Math.max(1, duration.toDays());
                    quantity = BigDecimal.valueOf(days);
                    priceLabel = days + " Day(s)";
                    break;
                case "NIGHT":
                    long nights = Math.max(1, duration.toDays());
                    quantity = BigDecimal.valueOf(nights);
                    priceLabel = nights + " Night(s)";
                    break;
                default:
                    throw new IllegalArgumentException("Unsupported pricing type: " + pricingType);
            }

            BigDecimal amount = unitPrice.multiply(quantity);

            InvoiceLine line = new InvoiceLine(
                    null,
                    invoice.getId(),
                    slot.getId(),
                    matchedService.getServiceName() + " (" + priceLabel + ")",
                    unitPrice,
                    quantity,
                    amount
            );

            invoice.getLines().add(line);
            subTotal = subTotal.add(amount);
        }

        invoice.setSubTotal(subTotal);
        invoice.setTax(BigDecimal.ZERO);  // Update if you decide to reintroduce tax logic
        invoice.setTotal(subTotal);

        return invoiceRepo.save(invoice);
    }

    /** Mark invoice as issued, lock amounts, later integrate with payment gateway */
    @Transactional
    public Invoice issueInvoice(Long invoiceId) {
        Invoice inv = invoiceRepo.findById(invoiceId)
                .orElseThrow(() -> new EntityNotFoundException("Invoice " + invoiceId));
        if (inv.getStatus() != Invoice.Status.DRAFT)
            throw new IllegalStateException("Invoice not in DRAFT state");

        for (InvoiceLine line : inv.getLines()) {
            ScheduleSlot slot = slotRepo.getReferenceById(line.getSlotId());
            slot.setStatus(SlotStatus.DONE);
            slotRepo.save(slot);
        }

        inv.setStatus(Invoice.Status.ISSUED);
        return inv;
    }

    @Transactional
    public void markPaid(Long invoiceId) {
        Invoice inv = invoiceRepo.findById(invoiceId).orElseThrow();
        inv.setStatus(Invoice.Status.PAID);
    }

    public List<Invoice> getUserInvoices(Long userId) {
        return invoiceRepo.findByUserProfileId(userId);
    }
}
