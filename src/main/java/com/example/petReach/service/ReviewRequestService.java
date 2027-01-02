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
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@Slf4j
public class ReviewRequestService {

    private final ScheduleSlotRepository slotRepo;
    private final ClientRepository clientRepo;
    private final UserRepository userRepo;
    private final EmailService emailService;

    public ReviewRequestService(ScheduleSlotRepository slotRepo, ClientRepository clientRepo,
                                 UserRepository userRepo, EmailService emailService) {
        this.slotRepo = slotRepo;
        this.clientRepo = clientRepo;
        this.userRepo = userRepo;
        this.emailService = emailService;
    }

    @Scheduled(cron = "0 0 10 * * *")
    @Async
    public void sendReviewRequests() {
        log.info("Running Google review request job");

        LocalDateTime yesterdayStart = LocalDate.now().minusDays(1).atStartOfDay();
        LocalDateTime yesterdayEnd = yesterdayStart.plusDays(1).minusNanos(1);

        List<ScheduleSlot> yesterdaySlots = slotRepo.findAppointedBetween(yesterdayStart, yesterdayEnd);
        Set<String> alreadySent = new HashSet<>();

        for (ScheduleSlot slot : yesterdaySlots) {
            try {
                if (slot.getClientId() == null) continue;

                Client client = clientRepo.findById(slot.getClientId()).orElse(null);
                UserProfile sitter = userRepo.findById(slot.getUserProfileId()).orElse(null);

                if (client == null || sitter == null || client.getEmail() == null) continue;
                if (slot.getUserProfileId() != null && slot.getUserProfileId().equals(3L)) continue;
                String pref = sitter.getReviewPreference();
                if (pref == null || "none".equals(pref)) continue;

                boolean wantsGoogle = ("google".equals(pref) || "both".equals(pref))
                        && sitter.getGoogleReviewUrl() != null && !sitter.getGoogleReviewUrl().isBlank();
                boolean wantsTailsurf = "tailsurf".equals(pref) || "both".equals(pref);

                if (!wantsGoogle && !wantsTailsurf) continue;

                String dedupeKey = client.getEmail() + ":" + slot.getUserProfileId();
                if (alreadySent.contains(dedupeKey)) continue;
                alreadySent.add(dedupeKey);

                String sitterName = sitter.getFirstName() + (sitter.getLastName() != null ? " " + sitter.getLastName() : "");
                String serviceType = slot.getServiceType() != null ? slot.getServiceType() : "your visit";

                String subject = "How was " + serviceType + " with " + sitterName + "?";
                StringBuilder body = new StringBuilder();
                body.append("Hey ").append(client.getName()).append(",\n\n");
                body.append("We hope ").append(serviceType).append(" with ").append(sitterName).append(" went great!\n\n");

                if (wantsTailsurf) {
                    body.append("If you have a moment, ").append(sitterName).append(" would love to hear how it went.\n\n");
                    body.append("Leave a review here:\n");
                    body.append("https://www.tailsurf.com/review/").append(sitter.getUserName().toLowerCase()).append("\n\n");
                }

                if (wantsGoogle) {
                    if (wantsTailsurf) {
                        body.append("You can also leave a Google review:\n");
                    } else {
                        body.append("If you have a moment, ").append(sitterName).append(" would really appreciate a Google review.\n\n");
                        body.append("Leave a review here:\n");
                    }
                    body.append(sitter.getGoogleReviewUrl()).append("\n\n");
                }

                body.append("Thank you!\n").append("— ").append(sitterName);

                emailService.sendEmail(client.getEmail(), subject, body.toString());
                log.info("Sent review request to {} for sitter {}", client.getEmail(), sitter.getId());

            } catch (Exception e) {
                log.error("Failed to send review request for slot {}", slot.getId(), e);
            }
        }

        log.info("Review request job complete — sent {} emails", alreadySent.size());
    }
}
