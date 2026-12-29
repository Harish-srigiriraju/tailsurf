package com.example.petReach.controller;

import com.example.petReach.entity.ServiceItem;
import com.example.petReach.entity.SocialMediaUrls;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import com.example.petReach.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.*;

@Slf4j
@RestController
@RequestMapping("/prospect")
@RequiredArgsConstructor
public class ProspectController {

    private final UserProfileService userProfileService;
    private final UserRepository userRepository;
    private final com.example.petReach.service.ActivityTracker activityTracker;

    private static final String ADMIN_KEY = "tailsurf-temp-reset-2026";

    @PostMapping("/create")
    public ResponseEntity<?> createProspect(@RequestBody Map<String, Object> body) {
        String adminKey = (String) body.get("adminKey");
        if (!ADMIN_KEY.equals(adminKey)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Denied"));
        }

        String username = ((String) body.getOrDefault("username", "")).trim().toLowerCase();
        if (username.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Username is required"));
        }
        if (userRepository.existsByUserNameIgnoreCase(username)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Username already taken"));
        }

        UserProfile prospect = new UserProfile();
        prospect.setUserName(username);
        prospect.setFirstName(sanitize((String) body.getOrDefault("firstName", "")));
        prospect.setLastName(sanitize((String) body.getOrDefault("lastName", "")));
        prospect.setBio(sanitize((String) body.getOrDefault("bio", "")));
        prospect.setCity(sanitize((String) body.getOrDefault("city", "")));
        prospect.setState(sanitize((String) body.getOrDefault("state", "")));
        prospect.setZipCode(sanitize((String) body.getOrDefault("zipCode", "")));
        prospect.setPlanType("free");
        prospect.setUnclaimed(true);

        String claimToken = UUID.randomUUID().toString().substring(0, 8);
        prospect.setClaimToken(claimToken);

        // Parse services
        @SuppressWarnings("unchecked")
        List<Map<String, Object>> services = (List<Map<String, Object>>) body.get("services");
        if (services != null && !services.isEmpty()) {
            List<ServiceItem> catalog = new ArrayList<>();
            for (Map<String, Object> svc : services) {
                ServiceItem item = new ServiceItem();
                item.setServiceName(sanitize((String) svc.getOrDefault("name", "")));
                Object priceObj = svc.get("price");
                if (priceObj instanceof Number) {
                    item.setPrice(BigDecimal.valueOf(((Number) priceObj).doubleValue()));
                } else if (priceObj instanceof String) {
                    item.setPrice(new BigDecimal((String) priceObj));
                }
                item.setPriceType(sanitize((String) svc.getOrDefault("priceType", "Hourly")));
                catalog.add(item);
            }
            prospect.setServiceCatalog(catalog);
        }

        // Parse social links
        @SuppressWarnings("unchecked")
        Map<String, String> social = (Map<String, String>) body.get("social");
        if (social != null) {
            SocialMediaUrls urls = new SocialMediaUrls();
            if (social.containsKey("instagram")) urls.setInstagram(sanitize(social.get("instagram")));
            if (social.containsKey("facebook")) urls.setFacebook(sanitize(social.get("facebook")));
            prospect.setSocialMediaUrls(urls);
        }

        userProfileService.saveUser(prospect);
        activityTracker.track("PROSPECT_CREATED", prospect.getId(), prospect.getFirstName(), "Unclaimed profile: " + username);
        log.info("Prospect profile created: {} (id={})", username, prospect.getId());

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("id", prospect.getId());
        response.put("username", username);
        response.put("claimToken", claimToken);
        response.put("profileUrl", "https://www.tailsurf.com/" + username);
        response.put("claimUrl", "https://www.tailsurf.com/register?claim=" + username);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/update/{id}")
    public ResponseEntity<?> updateProspect(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        String adminKey = (String) body.get("adminKey");
        if (!ADMIN_KEY.equals(adminKey)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Denied"));
        }
        UserProfile prospect = userProfileService.getUserProfileById(id);
        if (prospect == null) {
            return ResponseEntity.notFound().build();
        }
        if (body.containsKey("profilePhoto")) {
            prospect.setProfilePhoto(sanitize((String) body.get("profilePhoto")));
        }
        if (body.containsKey("firstName")) {
            prospect.setFirstName(sanitize((String) body.get("firstName")));
        }
        if (body.containsKey("bio")) {
            prospect.setBio(sanitize((String) body.get("bio")));
        }
        @SuppressWarnings("unchecked")
        Map<String, String> social = (Map<String, String>) body.get("social");
        if (social != null) {
            SocialMediaUrls urls = prospect.getSocialMediaUrls() != null ? prospect.getSocialMediaUrls() : new SocialMediaUrls();
            if (social.containsKey("instagram")) urls.setInstagram(sanitize(social.get("instagram")));
            if (social.containsKey("facebook")) urls.setFacebook(sanitize(social.get("facebook")));
            prospect.setSocialMediaUrls(urls);
        }
        userProfileService.saveUser(prospect);
        return ResponseEntity.ok(Map.of("message", "Updated", "id", id));
    }

    @GetMapping("/list")
    public ResponseEntity<?> listProspects(@RequestParam String adminKey) {
        if (!ADMIN_KEY.equals(adminKey)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Denied"));
        }
        List<UserProfile> all = userProfileService.getAllUsers();
        List<Map<String, Object>> prospects = new ArrayList<>();
        for (UserProfile u : all) {
            if (Boolean.TRUE.equals(u.getUnclaimed())) {
                Map<String, Object> p = new LinkedHashMap<>();
                p.put("id", u.getId());
                p.put("username", u.getUserName());
                p.put("firstName", u.getFirstName());
                p.put("city", u.getCity());
                p.put("state", u.getState());
                p.put("claimed", false);
                p.put("profileUrl", "https://www.tailsurf.com/" + u.getUserName());
                prospects.add(p);
            }
        }
        return ResponseEntity.ok(prospects);
    }

    private String sanitize(String input) {
        if (input == null) return null;
        return input.replaceAll("[<>\"']", "").trim();
    }
}
