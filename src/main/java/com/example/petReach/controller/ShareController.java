package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.service.S3Service;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.geom.Ellipse2D;
import java.awt.geom.RoundRectangle2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.net.URL;
import java.util.List;
import java.util.Map;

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
                + "<meta property='og:image' content='https://api.tailsurf.com/share/" + username + "?format=card'/>"
                + "<meta property='og:image:width' content='1200'/>"
                + "<meta property='og:image:height' content='630'/>"
                + "<meta name='twitter:card' content='summary_large_image'/>"
                + "<meta name='twitter:title' content='" + title.replace("'", "&#39;") + "'/>"
                + "<meta name='twitter:description' content='" + description.replace("'", "&#39;") + "'/>"
                + "<meta name='twitter:image' content='https://api.tailsurf.com/share/" + username + "?format=card'/>"
                + "<meta http-equiv='refresh' content='0;url=" + profileUrl + "'/>"
                + "</head><body><p>Redirecting to <a href='" + profileUrl + "'>" + name + " on tailsurf</a></p></body></html>";

        return ResponseEntity.ok(html);
    }

    @GetMapping(value = "/share/{username}", params = "format=card", produces = MediaType.IMAGE_JPEG_VALUE)
    public ResponseEntity<byte[]> generateCard(@PathVariable String username) {
        UserProfile u = userRepository.findByUserNameIgnoreCase(username);
        if (u == null) return ResponseEntity.notFound().build();

        try {
            String name = ((u.getFirstName() != null ? u.getFirstName() : "") + " " + (u.getLastName() != null ? u.getLastName() : "")).trim();
            String city = u.getCity() != null ? u.getCity() : "";
            String state = u.getState() != null ? u.getState() : "";
            String location = !city.isEmpty() ? city + ", " + state : "";

            BufferedImage img = new BufferedImage(1200, 630, BufferedImage.TYPE_INT_RGB);
            Graphics2D g = img.createGraphics();
            g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);

            // Background - brand green
            g.setColor(new Color(67, 98, 61));
            g.fillRect(0, 0, 1200, 630);

            // Right accent - lime
            g.setColor(new Color(200, 241, 105));
            g.fillRect(750, 0, 450, 630);

            // Profile photo on right
            String photoUrl = s3Service.generatePresignedUrl(u.getProfilePhoto());
            if (photoUrl != null) {
                try {
                    BufferedImage photo = ImageIO.read(new URL(photoUrl));
                    if (photo != null) {
                        int size = 200;
                        BufferedImage circle = new BufferedImage(size, size, BufferedImage.TYPE_INT_ARGB);
                        Graphics2D cg = circle.createGraphics();
                        cg.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
                        cg.setClip(new Ellipse2D.Float(0, 0, size, size));
                        int pw = photo.getWidth(), ph = photo.getHeight();
                        int min = Math.min(pw, ph);
                        cg.drawImage(photo, 0, 0, size, size, (pw-min)/2, (ph-min)/2, (pw+min)/2, (ph+min)/2, null);
                        cg.dispose();
                        // Purple ring
                        g.setColor(new Color(101, 92, 188));
                        g.setStroke(new BasicStroke(6));
                        g.drawOval(870, 55, 210, 210);
                        g.drawImage(circle, 875, 60, null);
                    }
                } catch (Exception ignored) {}
            }

            // Name on right
            Font nameFont = new Font("SansSerif", Font.BOLD, 32);
            g.setFont(nameFont);
            g.setColor(new Color(42, 62, 38));
            FontMetrics fm = g.getFontMetrics();
            int nameX = 975 - fm.stringWidth(name) / 2;
            g.drawString(name, Math.max(nameX, 770), 310);

            // Location
            if (!location.isEmpty()) {
                g.setFont(new Font("SansSerif", Font.PLAIN, 18));
                g.setColor(new Color(80, 110, 70));
                fm = g.getFontMetrics();
                g.drawString(location, 975 - fm.stringWidth(location) / 2, 340);
            }

            // Services on right
            List<?> services = u.getServiceCatalog();
            if (services != null) {
                g.setFont(new Font("SansSerif", Font.BOLD, 16));
                int sy = 380;
                for (int i = 0; i < Math.min(services.size(), 4); i++) {
                    Object svc = services.get(i);
                    String sName = "";
                    String sPrice = "";
                    if (svc instanceof Map) {
                        sName = String.valueOf(((Map<?,?>)svc).getOrDefault("serviceName", ""));
                        sPrice = "$" + ((Map<?,?>)svc).getOrDefault("price", "");
                    }
                    g.setColor(Color.WHITE);
                    g.fill(new RoundRectangle2D.Float(790, sy, 370, 40, 12, 12));
                    g.setColor(new Color(42, 62, 38));
                    g.drawString(sName, 805, sy + 26);
                    g.setColor(new Color(101, 92, 188));
                    fm = g.getFontMetrics();
                    g.drawString(sPrice, 1140 - fm.stringWidth(sPrice), sy + 26);
                    sy += 50;
                }
            }

            // Left side - headline
            g.setFont(new Font("SansSerif", Font.BOLD, 54));
            g.setColor(Color.WHITE);
            g.drawString("Your trusted", 60, 100);
            g.setColor(new Color(200, 241, 105));
            g.drawString("pet care pro", 60, 165);

            // Bio
            String bio = u.getBio() != null ? u.getBio() : "";
            if (bio.length() > 120) bio = bio.substring(0, 120) + "...";
            g.setFont(new Font("SansSerif", Font.PLAIN, 20));
            g.setColor(new Color(255, 255, 255, 180));
            // Word wrap bio
            String[] words = bio.split(" ");
            StringBuilder line = new StringBuilder();
            int ly = 220;
            for (String w : words) {
                if (g.getFontMetrics().stringWidth(line + w) > 620) {
                    g.drawString(line.toString().trim(), 60, ly);
                    line = new StringBuilder();
                    ly += 28;
                    if (ly > 320) break;
                }
                line.append(w).append(" ");
            }
            if (ly <= 320) g.drawString(line.toString().trim(), 60, ly);

            // tailsurf.com/username at bottom
            g.setFont(new Font("SansSerif", Font.BOLD, 24));
            g.setColor(new Color(200, 241, 105));
            g.drawString("tailsurf.com/" + username, 60, 540);

            g.setFont(new Font("SansSerif", Font.PLAIN, 16));
            g.setColor(new Color(255, 255, 255, 140));
            g.drawString("Book online · View services · Read reviews", 60, 575);

            g.dispose();

            ByteArrayOutputStream out = new ByteArrayOutputStream();
            ImageIO.write(img, "jpg", out);
            return ResponseEntity.ok()
                    .header("Cache-Control", "public, max-age=3600")
                    .body(out.toByteArray());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
