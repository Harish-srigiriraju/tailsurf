package com.example.petReach.service;

import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@Slf4j
public class BookingReminderService {

    private final ScheduleSlotRepository slotRepo;
    private final ClientRepository clientRepo;
    private final UserRepository userRepo;
    private final EmailService emailService;

    public BookingReminderService(ScheduleSlotRepository slotRepo, ClientRepository clientRepo,
                                   UserRepository userRepo, EmailService emailService) {
        this.slotRepo = slotRepo;
        this.clientRepo = clientRepo;
        this.userRepo = userRepo;
        this.emailService = emailService;
    }

    @Scheduled(cron = "0 0 9 * * *")
    @Async
    public void sendDailyReminders() {
        log.info("Running 24hr booking reminder job");

        LocalDateTime tomorrowStart = LocalDate.now().plusDays(1).atStartOfDay();
        LocalDateTime tomorrowEnd = tomorrowStart.plusDays(1).minusNanos(1);

        List<ScheduleSlot> tomorrowSlots = slotRepo.findAppointedBetween(tomorrowStart, tomorrowEnd);
        log.info("Found {} appointments for tomorrow", tomorrowSlots.size());

        for (ScheduleSlot slot : tomorrowSlots) {
            try {
                if (slot.getClientId() == null) continue;

                Client client = clientRepo.findById(slot.getClientId()).orElse(null);
                UserProfile sitter = userRepo.findById(slot.getUserProfileId()).orElse(null);

                if (client == null || sitter == null || client.getEmail() == null) continue;
                if (slot.getUserProfileId() != null && slot.getUserProfileId().equals(3L)) continue;

                String sitterName = sitter.getFirstName() + (sitter.getLastName() != null ? " " + sitter.getLastName() : "");
                String dateStr = slot.getStartTime().format(DateTimeFormatter.ofPattern("EEEE, MMMM d 'at' h:mm a"));
                String serviceType = slot.getServiceType() != null ? slot.getServiceType() : "your appointment";

                String subject = "Reminder: " + serviceType + " tomorrow with " + sitterName;
                String body = "Hey " + client.getName() + ",\n\n"
                        + "Just a reminder that you have " + serviceType + " scheduled for tomorrow — "
                        + dateStr + " with " + sitterName + ".\n\n"
                        + (client.getAddress() != null ? "Location: " + client.getAddress() + "\n\n" : "")
                        + (slot.getCancelToken() != null ? "Need to cancel? Use this link:\nhttps://www.tailsurf.com/booking/cancel/" + slot.getCancelToken() + "\n\n" : "")
                        + "See you tomorrow!\n"
                        + "— " + sitterName;

                emailService.sendEmail(client.getEmail(), subject, body);
                log.info("Sent reminder to {} for slot {}", client.getEmail(), slot.getId());

            } catch (Exception e) {
                log.error("Failed to send reminder for slot {}", slot.getId(), e);
            }
        }

        log.info("Booking reminder job complete");
    }
}
