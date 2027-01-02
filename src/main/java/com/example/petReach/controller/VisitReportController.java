package com.example.petReach.controller;

import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.entity.VisitReport;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.repository.VisitReportRepository;
import com.example.petReach.service.EmailService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.format.DateTimeFormatter;
import java.util.List;

@RestController
@RequestMapping("/api/visit-reports")
public class VisitReportController {

    private final VisitReportRepository reportRepo;
    private final ScheduleSlotRepository slotRepo;
    private final ClientRepository clientRepo;
    private final UserRepository userRepo;
    private final EmailService emailService;

    public VisitReportController(VisitReportRepository reportRepo, ScheduleSlotRepository slotRepo,
                                  ClientRepository clientRepo, UserRepository userRepo, EmailService emailService) {
        this.reportRepo = reportRepo;
        this.slotRepo = slotRepo;
        this.clientRepo = clientRepo;
        this.userRepo = userRepo;
        this.emailService = emailService;
    }

    private Long getAuthUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) return null;
        UserProfile user = userRepo.findByEmail(auth.getName());
        return user != null ? user.getId() : null;
    }

    private String sanitize(String input) {
        if (input == null) return null;
        return input.replaceAll("[<>\"']", "").trim();
    }

    @GetMapping("/slot/{slotId}")
    public ResponseEntity<?> getReportForSlot(@PathVariable Long slotId) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        VisitReport report = reportRepo.findBySlotId(slotId);
        if (report == null) return ResponseEntity.ok(null);
        if (!authId.equals(report.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        return ResponseEntity.ok(report);
    }

    @GetMapping
    public ResponseEntity<?> listMyReports() {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        return ResponseEntity.ok(reportRepo.findBySitterUserIdOrderByCreatedAtDesc(authId));
    }

    @PostMapping("/slot/{slotId}")
    public ResponseEntity<?> createReport(@PathVariable Long slotId, @RequestBody VisitReport report) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        ScheduleSlot slot = slotRepo.findById(slotId).orElse(null);
        if (slot == null) return ResponseEntity.status(404).body("Booking not found");
        if (!authId.equals(slot.getUserProfileId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        VisitReport existing = reportRepo.findBySlotId(slotId);
        if (existing != null) return ResponseEntity.status(409).body("Report already exists for this booking");

        report.setId(null);
        report.setSlotId(slotId);
        report.setSitterUserId(authId);
        report.setClientId(slot.getClientId());
        report.setNotes(sanitize(report.getNotes()));
        report.setHighlights(sanitize(report.getHighlights()));
        report.setMood(sanitize(report.getMood()));

        VisitReport saved = reportRepo.save(report);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{reportId}")
    public ResponseEntity<?> updateReport(@PathVariable Long reportId, @RequestBody VisitReport updated) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        VisitReport existing = reportRepo.findById(reportId).orElse(null);
        if (existing == null) return ResponseEntity.status(404).build();
        if (!authId.equals(existing.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        if (updated.getNotes() != null) existing.setNotes(sanitize(updated.getNotes()));
        if (updated.getHighlights() != null) existing.setHighlights(sanitize(updated.getHighlights()));
        if (updated.getMood() != null) existing.setMood(sanitize(updated.getMood()));
        if (updated.getAte() != null) existing.setAte(updated.getAte());
        if (updated.getDrank() != null) existing.setDrank(updated.getDrank());
        if (updated.getPottied() != null) existing.setPottied(updated.getPottied());
        if (updated.getExercised() != null) existing.setExercised(updated.getExercised());
        if (updated.getPhotoUrls() != null) existing.setPhotoUrls(updated.getPhotoUrls());

        return ResponseEntity.ok(reportRepo.save(existing));
    }

    @PostMapping("/{reportId}/send")
    public ResponseEntity<?> sendReportToOwner(@PathVariable Long reportId) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        VisitReport report = reportRepo.findById(reportId).orElse(null);
        if (report == null) return ResponseEntity.status(404).build();
        if (!authId.equals(report.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Client client = report.getClientId() != null ? clientRepo.findById(report.getClientId()).orElse(null) : null;
        UserProfile sitter = userRepo.findById(report.getSitterUserId()).orElse(null);

        if (client == null || client.getEmail() == null) {
            return ResponseEntity.status(400).body("Client email not available");
        }
        if (sitter == null) {
            return ResponseEntity.status(400).body("Sitter profile not found");
        }

        ScheduleSlot slot = slotRepo.findById(report.getSlotId()).orElse(null);
        String sitterName = sitter.getFirstName() + (sitter.getLastName() != null ? " " + sitter.getLastName() : "");
        String dateStr = slot != null && slot.getStartTime() != null
                ? slot.getStartTime().format(DateTimeFormatter.ofPattern("EEEE, MMMM d"))
                : "your recent visit";
        String serviceType = slot != null && slot.getServiceType() != null ? slot.getServiceType() : "Visit";

        StringBuilder body = new StringBuilder();
        body.append("Hey ").append(client.getName()).append(",\n\n");
        body.append("Here's your visit report from ").append(sitterName).append(" for ").append(serviceType).append(" on ").append(dateStr).append(".\n\n");

        if (report.getMood() != null) body.append("Mood: ").append(report.getMood()).append("\n");

        body.append("Ate: ").append(Boolean.TRUE.equals(report.getAte()) ? "Yes" : "No");
        body.append(" · Drank: ").append(Boolean.TRUE.equals(report.getDrank()) ? "Yes" : "No");
        body.append(" · Potty: ").append(Boolean.TRUE.equals(report.getPottied()) ? "Yes" : "No");
        body.append(" · Exercise: ").append(Boolean.TRUE.equals(report.getExercised()) ? "Yes" : "No");
        body.append("\n\n");

        if (report.getHighlights() != null && !report.getHighlights().isBlank()) {
            body.append("Highlights: ").append(report.getHighlights()).append("\n\n");
        }
        if (report.getNotes() != null && !report.getNotes().isBlank()) {
            body.append("Notes: ").append(report.getNotes()).append("\n\n");
        }

        body.append("— ").append(sitterName);

        emailService.sendEmail(client.getEmail(), sitterName + " — Visit report for " + dateStr, body.toString());

        report.setSentToOwner(true);
        reportRepo.save(report);

        return ResponseEntity.ok("Report sent to " + client.getEmail());
    }
}
