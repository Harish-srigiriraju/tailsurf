package com.example.petReach.controller;

import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.SlotStatus;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/calendar")
public class CalendarFeedController {

    private final ScheduleSlotRepository slotRepo;
    private final ClientRepository clientRepo;
    private final UserRepository userRepo;

    public CalendarFeedController(ScheduleSlotRepository slotRepo, ClientRepository clientRepo,
                                   UserRepository userRepo) {
        this.slotRepo = slotRepo;
        this.clientRepo = clientRepo;
        this.userRepo = userRepo;
    }

    @GetMapping(value = "/feed/{username}.ics", produces = "text/calendar;charset=UTF-8")
    public ResponseEntity<String> getCalendarFeed(@PathVariable String username) {
        UserProfile sitter = userRepo.findByUserName(username.toLowerCase());
        if (sitter == null) return ResponseEntity.notFound().build();

        List<ScheduleSlot> slots = slotRepo.findByUserProfileId(sitter.getId());
        String sitterName = sitter.getFirstName() + (sitter.getLastName() != null ? " " + sitter.getLastName() : "");

        StringBuilder ical = new StringBuilder();
        ical.append("BEGIN:VCALENDAR\r\n");
        ical.append("VERSION:2.0\r\n");
        ical.append("PRODID:-//Tailsurf//Calendar//EN\r\n");
        ical.append("CALSCALE:GREGORIAN\r\n");
        ical.append("METHOD:PUBLISH\r\n");
        ical.append("X-WR-CALNAME:").append(escapeIcal(sitterName)).append(" — Tailsurf\r\n");
        ical.append("X-WR-TIMEZONE:America/New_York\r\n");

        DateTimeFormatter dtFormat = DateTimeFormatter.ofPattern("yyyyMMdd'T'HHmmss");

        for (ScheduleSlot slot : slots) {
            if (slot.getStatus() == SlotStatus.CANCELLED) continue;
            if (slot.getStartTime() == null) continue;

            Client client = slot.getClientId() != null ? clientRepo.findById(slot.getClientId()).orElse(null) : null;
            String clientName = client != null ? client.getName() : "";
            String petName = client != null && client.getPetName() != null ? client.getPetName() : "";
            String serviceType = slot.getServiceType() != null ? slot.getServiceType() : "Appointment";
            String address = client != null && client.getAddress() != null ? client.getAddress() : "";
            String status = slot.getStatus() == SlotStatus.APPOINTED ? "CONFIRMED" : "TENTATIVE";

            String summary = serviceType;
            if (!clientName.isEmpty()) summary += " — " + clientName;
            if (!petName.isEmpty()) summary += " (" + petName + ")";

            String description = "";
            if (!clientName.isEmpty()) description += "Client: " + clientName + "\\n";
            if (!petName.isEmpty()) description += "Pet: " + petName + "\\n";
            if (client != null && client.getContactNumber() != null) description += "Phone: " + client.getContactNumber() + "\\n";
            if (slot.getNote() != null && !slot.getNote().isEmpty()) description += "Note: " + slot.getNote() + "\\n";

            LocalDateTime end = slot.getEndTime() != null ? slot.getEndTime() : slot.getStartTime().plusHours(1);

            ical.append("BEGIN:VEVENT\r\n");
            ical.append("UID:").append(slot.getId()).append("@tailsurf.com\r\n");
            ical.append("DTSTART:").append(slot.getStartTime().format(dtFormat)).append("\r\n");
            ical.append("DTEND:").append(end.format(dtFormat)).append("\r\n");
            ical.append("SUMMARY:").append(escapeIcal(summary)).append("\r\n");
            if (!description.isEmpty()) ical.append("DESCRIPTION:").append(escapeIcal(description)).append("\r\n");
            if (!address.isEmpty()) ical.append("LOCATION:").append(escapeIcal(address)).append("\r\n");
            ical.append("STATUS:").append(status).append("\r\n");
            ical.append("DTSTAMP:").append(LocalDateTime.now().format(dtFormat)).append("\r\n");
            ical.append("END:VEVENT\r\n");
        }

        ical.append("END:VCALENDAR\r\n");

        return ResponseEntity.ok()
                .header("Content-Type", "text/calendar; charset=UTF-8")
                .header("Content-Disposition", "inline; filename=\"" + username + "-tailsurf.ics\"")
                .body(ical.toString());
    }

    private String escapeIcal(String text) {
        if (text == null) return "";
        return text.replace("\\", "\\\\").replace(",", "\\,").replace(";", "\\;");
    }
}
