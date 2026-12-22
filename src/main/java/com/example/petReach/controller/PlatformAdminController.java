package com.example.petReach.controller;

import com.example.petReach.entity.SalesLead;
import com.example.petReach.entity.SalesLeadNote;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.ActivityLogRepository;
import com.example.petReach.repository.ErrorLogRepository;
import com.example.petReach.repository.SalesLeadRepository;
import com.example.petReach.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/platform-admin")
@RequiredArgsConstructor
public class PlatformAdminController {

    private static final Set<String> ADMIN_EMAILS = Set.of(
            "harish.wb@gmail.com"
    );

    private final ErrorLogRepository errorLogRepository;
    private final ActivityLogRepository activityLogRepository;
    private final UserRepository userRepository;
    private final SalesLeadRepository salesLeadRepository;

    private boolean isAdmin() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) return false;
        return ADMIN_EMAILS.contains(auth.getName().toLowerCase());
    }

    @GetMapping("/overview")
    public ResponseEntity<Map<String, Object>> overview() {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime today = now.toLocalDate().atStartOfDay();
        LocalDateTime week = now.minusDays(7);
        LocalDateTime month = now.minusDays(30);

        List<UserProfile> allUsers = userRepository.findAll();
        long totalUsers = allUsers.size();
        long proUsers = allUsers.stream().filter(u -> {
            String p = u.getPlanType();
            return p != null && (p.equals("pro") || p.equals("pro_trial") || p.equals("pro_beta_founding"));
        }).count();
        long freeUsers = totalUsers - proUsers;

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("totalUsers", totalUsers);
        result.put("proUsers", proUsers);
        result.put("freeUsers", freeUsers);
        result.put("signupsToday", activityLogRepository.countByActionSince("SIGNUP", today));
        result.put("signupsWeek", activityLogRepository.countByActionSince("SIGNUP", week));
        result.put("signupsMonth", activityLogRepository.countByActionSince("SIGNUP", month));
        result.put("loginsToday", activityLogRepository.countByActionSince("LOGIN", today));
        result.put("profileViewsToday", activityLogRepository.countByActionSince("PROFILE_VIEW", today));
        result.put("profileViewsWeek", activityLogRepository.countByActionSince("PROFILE_VIEW", week));
        result.put("contactFormsToday", activityLogRepository.countByActionSince("CONTACT_FORM", today));
        result.put("bookingsToday", activityLogRepository.countByActionSince("BOOKING", today));
        result.put("bookingsWeek", activityLogRepository.countByActionSince("BOOKING", week));
        result.put("errorsToday", errorLogRepository.countSince(today));
        result.put("errors5xxToday", errorLogRepository.count5xxSince(today));
        result.put("errors4xxToday", errorLogRepository.count4xxSince(today));
        result.put("errorsWeek", errorLogRepository.countSince(week));
        return ResponseEntity.ok(result);
    }

    @GetMapping("/errors")
    public ResponseEntity<?> errors(

            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(required = false) String type) {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        if ("5xx".equals(type)) {
            return ResponseEntity.ok(errorLogRepository.findByStatusCodeBetweenOrderByTimestampDesc(500, 599, PageRequest.of(page, size)));
        } else if ("4xx".equals(type)) {
            return ResponseEntity.ok(errorLogRepository.findByStatusCodeBetweenOrderByTimestampDesc(400, 499, PageRequest.of(page, size)));
        }
        return ResponseEntity.ok(errorLogRepository.findAllByOrderByTimestampDesc(PageRequest.of(page, size)));
    }

    @GetMapping("/errors/top-paths")
    public ResponseEntity<?> topErrorPaths() {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        LocalDateTime week = LocalDateTime.now().minusDays(7);
        List<Object[]> rows = errorLogRepository.topErrorPaths(week);
        List<Map<String, Object>> result = rows.stream().limit(10).map(r -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("path", r[0]);
            m.put("count", r[1]);
            return m;
        }).collect(Collectors.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/activity")
    public ResponseEntity<?> activity(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(required = false) String action) {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        if (action != null && !action.isEmpty()) {
            return ResponseEntity.ok(activityLogRepository.findByActionOrderByTimestampDesc(action, PageRequest.of(page, size)));
        }
        return ResponseEntity.ok(activityLogRepository.findAllByOrderByTimestampDesc(PageRequest.of(page, size)));
    }

    @GetMapping("/activity/breakdown")
    public ResponseEntity<?> activityBreakdown() {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        LocalDateTime week = LocalDateTime.now().minusDays(7);
        List<Object[]> rows = activityLogRepository.actionBreakdown(week);
        List<Map<String, Object>> result = rows.stream().map(r -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("action", r[0]);
            m.put("count", r[1]);
            return m;
        }).collect(Collectors.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/users")
    public ResponseEntity<?> users() {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        List<UserProfile> all = userRepository.findAll();
        List<Map<String, Object>> result = all.stream().map(u -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", u.getId());
            m.put("name", u.getFirstName() + " " + u.getLastName());
            m.put("profilePhoto", u.getProfilePhoto());
            m.put("email", u.getEmail());
            m.put("storeName", u.getFirstName() != null ? u.getFirstName().toLowerCase() : null);
            m.put("planType", u.getPlanType());
            m.put("isFoundingSitter", u.getIsFoundingSitter());
            m.put("planCancelled", u.getPlanCancelled());
            m.put("city", u.getCity());
            m.put("state", u.getState());
            m.put("bio", u.getBio() != null && !u.getBio().isEmpty());
            m.put("hasServices", u.getServiceCatalog() != null && !u.getServiceCatalog().isEmpty());
            m.put("hasPhotos", u.getPhotoGallery() != null && !u.getPhotoGallery().isEmpty());
            m.put("hasTestimonials", u.getTestimonials() != null && !u.getTestimonials().isEmpty());
            m.put("profileComplete", isProfileComplete(u));
            return m;
        }).collect(Collectors.toList());
        return ResponseEntity.ok(result);
    }

    private boolean isProfileComplete(UserProfile u) {
        return u.getBio() != null && !u.getBio().isEmpty()
                && u.getProfilePhoto() != null
                && u.getCity() != null
                && u.getServiceCatalog() != null && !u.getServiceCatalog().isEmpty();
    }

    // ==================== SALES LEADS ====================

    @GetMapping("/leads")
    public ResponseEntity<?> getLeads(@RequestParam(required = false) String stage) {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        if (stage != null && !stage.isEmpty()) {
            return ResponseEntity.ok(salesLeadRepository.findByStageOrderByUpdatedAtDesc(stage));
        }
        return ResponseEntity.ok(salesLeadRepository.findAllByOrderByUpdatedAtDesc());
    }

    @GetMapping("/leads/{id}")
    public ResponseEntity<?> getLead(@PathVariable Long id) {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        return salesLeadRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/leads")
    public ResponseEntity<?> createLead(@RequestBody SalesLead lead) {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        return ResponseEntity.ok(salesLeadRepository.save(lead));
    }

    @PutMapping("/leads/{id}")
    public ResponseEntity<?> updateLead(@PathVariable Long id, @RequestBody SalesLead updated) {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        return salesLeadRepository.findById(id).map(existing -> {
            if (updated.getName() != null) existing.setName(updated.getName());
            if (updated.getEmail() != null) existing.setEmail(updated.getEmail());
            if (updated.getPhone() != null) existing.setPhone(updated.getPhone());
            if (updated.getCity() != null) existing.setCity(updated.getCity());
            if (updated.getState() != null) existing.setState(updated.getState());
            if (updated.getSource() != null) existing.setSource(updated.getSource());
            if (updated.getStage() != null) existing.setStage(updated.getStage());
            if (updated.getPriority() != null) existing.setPriority(updated.getPriority());
            if (updated.getBusinessInfo() != null) existing.setBusinessInfo(updated.getBusinessInfo());
            if (updated.getEstimatedPets() != null) existing.setEstimatedPets(updated.getEstimatedPets());
            if (updated.getCurrentTool() != null) existing.setCurrentTool(updated.getCurrentTool());
            if (updated.getNotes() != null) existing.setNotes(updated.getNotes());
            if (updated.getNextFollowUp() != null) existing.setNextFollowUp(updated.getNextFollowUp());
            if (updated.getLastContactedAt() != null) existing.setLastContactedAt(updated.getLastContactedAt());
            if (updated.getConvertedUserId() != null) existing.setConvertedUserId(updated.getConvertedUserId());
            return ResponseEntity.ok(salesLeadRepository.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/leads/{id}")
    public ResponseEntity<?> deleteLead(@PathVariable Long id) {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        salesLeadRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }

    @PostMapping("/leads/{id}/notes")
    public ResponseEntity<?> addNote(@PathVariable Long id, @RequestBody SalesLeadNote note) {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        return salesLeadRepository.findById(id).map(lead -> {
            note.setLead(lead);
            lead.getTouchpoints().add(note);
            if ("CALL".equals(note.getType()) || "EMAIL".equals(note.getType()) || "MEETING".equals(note.getType())) {
                lead.setLastContactedAt(LocalDateTime.now());
            }
            salesLeadRepository.save(lead);
            return ResponseEntity.ok(Map.of("success", true));
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/leads/pipeline")
    public ResponseEntity<?> pipeline() {
        if (!isAdmin()) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        List<Object[]> stages = salesLeadRepository.countByStage();
        List<Object[]> sources = salesLeadRepository.countBySource();
        List<SalesLead> overdue = salesLeadRepository.findOverdueFollowUps();

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("stages", stages.stream().map(r -> Map.of("stage", r[0], "count", r[1])).collect(Collectors.toList()));
        result.put("sources", sources.stream().map(r -> Map.of("source", r[0], "count", r[1])).collect(Collectors.toList()));
        result.put("totalLeads", salesLeadRepository.count());
        result.put("converted", salesLeadRepository.countConverted());
        result.put("overdueFollowUps", overdue.size());
        return ResponseEntity.ok(result);
    }
}
