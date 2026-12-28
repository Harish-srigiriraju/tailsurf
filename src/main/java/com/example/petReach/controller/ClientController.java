package com.example.petReach.controller;

import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.SlotStatus;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.service.EmailService;
import com.example.petReach.service.ScheduleServiceImpl;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.format.DateTimeFormatter;
import java.util.List;

@RestController
@RequestMapping("/client")
public class ClientController {

    private final ScheduleServiceImpl scheduleService;
    private final ScheduleSlotRepository slotRepo;
    private final ClientRepository clientRepo;
    private final UserRepository userRepo;
    private final EmailService emailService;
    private final com.example.petReach.service.CaptchaService captchaService;

    public ClientController(ScheduleServiceImpl scheduleService, ScheduleSlotRepository slotRepo, ClientRepository clientRepo, UserRepository userRepo, EmailService emailService, com.example.petReach.service.CaptchaService captchaService) {
        this.scheduleService = scheduleService;
        this.slotRepo = slotRepo;
        this.clientRepo = clientRepo;
        this.userRepo = userRepo;
        this.emailService = emailService;
        this.captchaService = captchaService;
    }

    // Get available slots for unregistered client
    @GetMapping("/slots/{userId}")
    public List<ScheduleSlot> getAvailableSlots(@PathVariable Long userId) {
        return scheduleService.getUserSchedule(userId);
    }

    // Book a slot and create a client
    @PostMapping("/book/{slotId}")
    public ResponseEntity<?> bookSlot(@PathVariable Long slotId, @RequestBody Client client,
                                       @RequestParam(required = false) String serviceType,
                                       @RequestParam(required = false) String pricingType,
                                       @RequestHeader(value = "X-Captcha-Token", required = false) String captchaToken) {
        if (!captchaService.verify(captchaToken)) {
            return ResponseEntity.badRequest().body("Please complete the captcha and try again");
        }
        try {
            ScheduleSlot slot = slotRepo.findById(slotId).orElse(null);
            if (slot == null) return ResponseEntity.status(404).body("This time slot is no longer available");

            // Validate serviceType/pricingType against sitter's catalog to prevent price manipulation
            if (serviceType != null) {
                UserProfile sitter = userRepo.findById(slot.getUserProfileId()).orElse(null);
                if (sitter != null && sitter.getServiceCatalog() != null) {
                    boolean validService = sitter.getServiceCatalog().stream()
                            .anyMatch(s -> serviceType.equals(s.getServiceName()));
                    if (!validService) {
                        return ResponseEntity.status(400).body("This service isn't offered by this pet sitter");
                    }
                }
                slot.setServiceType(serviceType);
            }
            if (pricingType != null) slot.setPricingType(pricingType);
            slotRepo.save(slot);

            ScheduleSlot booked = scheduleService.bookSlot(slotId, client);
            return ResponseEntity.ok(booked);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        } catch (IllegalStateException e) {
            return ResponseEntity.status(409).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Couldn't complete your request. Please try again.");
        }
    }

    // Cancel a booking by token (from email link — no auth needed)
    @GetMapping("/cancel/token/{token}")
    public ResponseEntity<?> cancelByToken(@PathVariable String token) {
        try {
            ScheduleSlot slot = slotRepo.findByCancelToken(token);
            if (slot == null) {
                return ResponseEntity.status(404).body("This cancellation link is invalid or has already been used");
            }
            if (slot.getStatus() == SlotStatus.CANCELLED) {
                return ResponseEntity.ok("This request was already cancelled");
            }

            slot.setStatus(SlotStatus.CANCELLED);
            slot.setCancelToken(null);
            slotRepo.save(slot);

            Client client = slot.getClientId() != null ? clientRepo.findById(slot.getClientId()).orElse(null) : null;
            UserProfile sitter = userRepo.findById(slot.getUserProfileId()).orElse(null);

            if (sitter != null && client != null) {
                String sitterName = sitter.getFirstName() + (sitter.getLastName() != null ? " " + sitter.getLastName() : "");
                String serviceType = slot.getServiceType() != null ? slot.getServiceType() : "Not specified";
                String dateStr = slot.getStartTime() != null ? slot.getStartTime().format(DateTimeFormatter.ofPattern("EEEE, MMMM d, yyyy 'at' h:mm a")) : "Not specified";

                emailService.sendEmail(client.getEmail(),
                    sitterName + " — Request cancelled",
                    "Your request with " + sitterName + " has been cancelled.\n\nService: " + serviceType + "\nDate: " + dateStr);

                if (sitter.getEmail() != null) {
                    emailService.sendEmail(sitter.getEmail(),
                        sitterName + " — Request cancelled by " + client.getName(),
                        "A request has been cancelled by the pet owner.\n\nClient: " + client.getName() + "\nEmail: " + client.getEmail() + "\nService: " + serviceType + "\nDate: " + dateStr + "\n\nThe time slot is now available.");
                }
            }

            return ResponseEntity.ok("Request cancelled");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Couldn't cancel the request. Please try again.");
        }
    }

    // Cancel a booking by email verification (from app)
    @PostMapping("/cancel/{slotId}")
    public ResponseEntity<?> cancelBooking(@PathVariable Long slotId, @RequestParam String email) {
        try {
            ScheduleSlot slot = slotRepo.findById(slotId)
                    .orElseThrow(() -> new EntityNotFoundException("Booking not found"));

            if (slot.getClientId() == null) {
                return ResponseEntity.status(400).body("No client associated with this booking");
            }

            Client client = clientRepo.findById(slot.getClientId())
                    .orElseThrow(() -> new EntityNotFoundException("Client not found"));

            // Verify the email matches the booking's client email
            if (!email.equalsIgnoreCase(client.getEmail())) {
                return ResponseEntity.status(403).body("Email does not match the booking");
            }

            if (slot.getStatus() == SlotStatus.CANCELLED) {
                return ResponseEntity.status(409).body("Booking is already cancelled");
            }

            // Cancel the booking
            slot.setStatus(SlotStatus.CANCELLED);
            slotRepo.save(slot);

            // Send cancellation emails to both parties
            UserProfile sitter = userRepo.findById(slot.getUserProfileId()).orElse(null);
            if (sitter != null) {
                String sitterName = sitter.getFirstName() + (sitter.getLastName() != null ? " " + sitter.getLastName() : "");
                String serviceType = slot.getServiceType() != null ? slot.getServiceType() : "Not specified";
                String dateStr = slot.getStartTime() != null ? slot.getStartTime().format(DateTimeFormatter.ofPattern("EEEE, MMMM d, yyyy 'at' h:mm a")) : "Not specified";

                // Email to client
                String clientSubject = sitterName + " — Request cancelled";
                String clientBody = "Your request with " + sitterName + " has been cancelled.\n\n"
                        + "Service: " + serviceType + "\n"
                        + "Date: " + dateStr + "\n\n"
                        + "Please contact " + sitterName + " directly for questions.";
                emailService.sendEmail(client.getEmail(), clientSubject, clientBody);

                // Email to sitter
                if (sitter.getEmail() != null) {
                    String sitterSubject = sitterName + " — Request cancelled by " + client.getName();
                    String sitterBody = "A request has been cancelled by the pet owner.\n\n"
                            + "Client: " + client.getName() + "\n"
                            + "Email: " + client.getEmail() + "\n"
                            + "Service: " + serviceType + "\n"
                            + "Date: " + dateStr + "\n\n"
                            + "The time slot is now available for other requests.";
                    emailService.sendEmail(sitter.getEmail(), sitterSubject, sitterBody);
                }
            }

            return ResponseEntity.ok("Request cancelled");
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body("Request not found");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Couldn't cancel the request. Please try again.");
        }
    }

}
