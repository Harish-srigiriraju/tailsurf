package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.service.S3Service;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
public class ShareController {

    private final UserRepository userRepository;
    private final S3Service s3Service;

    @GetMapping(value = "/share/{username}", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> shareProfile(@PathVariable String username,
            @RequestHeader(value = "User-Agent", defaultValue = "") String userAgent) {

        UserProfile u = userRepository.findByUserNameIgnoreCase(username);
        if (u == null) {
            return ResponseEntity.ok("<html><head><meta http-equiv='refresh' content='0;url=https://www.tailsurf.com/" + username + "'/></head></html>");
        }

        String name = (u.getFirstName() != null ? u.getFirstName() : "") + " " + (u.getLastName() != null ? u.getLastName() : "");
        name = name.trim();
        String bio = u.getBio() != null ? u.getBio().replace("\"", "&quot;").replace("<", "").replace(">", "") : "Pet sitter on tailsurf";
        String city = u.getCity() != null ? u.getCity() : "";
        String state = u.getState() != null ? u.getState() : "";
        String location = !city.isEmpty() ? city + ", " + state : "";

        String imageUrl = "";
        if (u.getProfilePhoto() != null && !u.getProfilePhoto().isBlank()) {
            String signed = s3Service.generatePresignedUrl(u.getProfilePhoto());
            if (signed != null) imageUrl = signed;
        }

        String title = name + " — Pet Sitter" + (!location.isEmpty() ? " in " + location : "") + " | tailsurf";
        String description = bio.length() > 200 ? bio.substring(0, 200) + "..." : bio;
        String profileUrl = "https://www.tailsurf.com/" + username;

        String html = "<!DOCTYPE html><html><head>"
                + "<meta charset='utf-8'/>"
                + "<title>" + title + "</title>"
                + "<meta property='og:type' content='profile'/>"
                + "<meta property='og:title' content='" + title.replace("'", "&#39;") + "'/>"
                + "<meta property='og:description' content='" + description.replace("'", "&#39;") + "'/>"
                + "<meta property='og:url' content='" + profileUrl + "'/>"
                + (imageUrl.isEmpty() ? "" : "<meta property='og:image' content='" + imageUrl + "'/>")
                + "<meta name='twitter:card' content='summary'/>"
                + "<meta name='twitter:title' content='" + title.replace("'", "&#39;") + "'/>"
                + "<meta name='twitter:description' content='" + description.replace("'", "&#39;") + "'/>"
                + (imageUrl.isEmpty() ? "" : "<meta name='twitter:image' content='" + imageUrl + "'/>")
                + "<meta http-equiv='refresh' content='0;url=" + profileUrl + "'/>"
                + "</head><body><p>Redirecting to <a href='" + profileUrl + "'>" + name + " on tailsurf</a></p></body></html>";

        return ResponseEntity.ok(html);
    }
}
