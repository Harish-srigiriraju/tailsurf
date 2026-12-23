package com.example.petReach.controller;

import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.entity.UserProfile;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final ScheduleSlotRepository scheduleSlotRepository;
    private final UserRepository userRepository;

    private Long getAuthUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) return null;
        UserProfile user = userRepository.findByEmail(auth.getName());
        return user != null ? user.getId() : null;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<Map<String, Object>> getAnalytics(@PathVariable Long userId) {
        Long authId = getAuthUserId();
        if (authId == null || !authId.equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        Map<String, Object> analytics = new HashMap<>();

        Optional<UserProfile> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        UserProfile user = userOpt.get();
        List<ScheduleSlot> allSlots = scheduleSlotRepository.findByUserProfileId(userId);

        List<ScheduleSlot> bookedSlots = allSlots.stream()
                .filter(s -> s.getStatus() != null && "BOOKED".equalsIgnoreCase(s.getStatus().name()))
                .collect(Collectors.toList());

        analytics.put("totalBookings", bookedSlots.size());

        LocalDateTime startOfMonth = LocalDate.now().withDayOfMonth(1).atStartOfDay();
        long thisMonthBookings = bookedSlots.stream()
                .filter(s -> s.getStartTime() != null && s.getStartTime().isAfter(startOfMonth))
                .count();
        analytics.put("thisMonthBookings", thisMonthBookings);

        double totalRevenue = 0;
        for (ScheduleSlot slot : bookedSlots) {
            if (user.getServiceCatalog() != null && slot.getServiceType() != null) {
                for (var svc : user.getServiceCatalog()) {
                    if (svc.getServiceName() != null && svc.getServiceName().equalsIgnoreCase(slot.getServiceType()) && svc.getPrice() != null) {
                        totalRevenue += svc.getPrice().doubleValue();
                        break;
                    }
                }
            }
        }
        analytics.put("totalRevenue", totalRevenue);

        analytics.put("profileViews", user.getProfileViews() != null ? user.getProfileViews() : 0);

        List<Map<String, Object>> recentBookings = bookedSlots.stream()
                .sorted((a, b) -> {
                    if (a.getStartTime() == null || b.getStartTime() == null) return 0;
                    return b.getStartTime().compareTo(a.getStartTime());
                })
                .limit(10)
                .map(slot -> {
                    Map<String, Object> booking = new HashMap<>();
                    booking.put("date", slot.getStartTime() != null ? slot.getStartTime().toLocalDate().toString() : "");
                    booking.put("time", slot.getStartTime() != null ? slot.getStartTime().toLocalTime().toString() : "");
                    booking.put("status", slot.getStatus() != null ? slot.getStatus().name() : "");
                    booking.put("service", slot.getServiceType() != null ? slot.getServiceType() : "");
                    return booking;
                })
                .collect(Collectors.toList());
        analytics.put("recentBookings", recentBookings);

        List<Map<String, Object>> monthlyBookings = new ArrayList<>();
        for (int i = 5; i >= 0; i--) {
            LocalDateTime monthStart = LocalDate.now().minusMonths(i).withDayOfMonth(1).atStartOfDay();
            LocalDateTime monthEnd = monthStart.plusMonths(1);
            long count = bookedSlots.stream()
                    .filter(s -> s.getStartTime() != null && s.getStartTime().isAfter(monthStart) && s.getStartTime().isBefore(monthEnd))
                    .count();
            Map<String, Object> m = new HashMap<>();
            m.put("month", monthStart.getMonth().toString().substring(0, 3));
            m.put("count", count);
            monthlyBookings.add(m);
        }
        analytics.put("monthlyBookings", monthlyBookings);

        analytics.put("planType", user.getPlanType() != null ? user.getPlanType() : "free");
        analytics.put("isFoundingSitter", user.getIsFoundingSitter() != null ? user.getIsFoundingSitter() : false);

        return ResponseEntity.ok(analytics);
    }

    @PostMapping("/track-view/{userId}")
    public ResponseEntity<Void> trackProfileView(@PathVariable Long userId) {
        Optional<UserProfile> userOpt = userRepository.findById(userId);
        if (userOpt.isPresent()) {
            UserProfile user = userOpt.get();
            user.setProfileViews(user.getProfileViews() != null ? user.getProfileViews() + 1 : 1);
            userRepository.save(user);
        }
        return ResponseEntity.ok().build();
    }
}
