package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.entity.ServiceItem;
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

        String zip = u.getZipCode() != null ? " " + u.getZipCode() : "";

        String title = name + (!location.isEmpty() ? " — " + location : "") + " | Pet Sitter";
        StringBuilder desc = new StringBuilder();
        if (bio.length() > 5) {
            String shortBio = bio.length() > 120 ? bio.substring(0, 120) + "..." : bio;
            desc.append(shortBio);
        }
        List<ServiceItem> svcs = u.getServiceCatalog();
        if (svcs != null && !svcs.isEmpty()) {
            if (desc.length() > 0) desc.append(" · ");
            int count = Math.min(svcs.size(), 3);
            for (int i = 0; i < count; i++) {
                if (i > 0) desc.append(", ");
                desc.append(svcs.get(i).getServiceName());
            }
            if (svcs.size() > 3) desc.append(" +").append(svcs.size() - 3).append(" more");
        }
        String description = desc.length() > 0 ? desc.toString() : name + (!location.isEmpty() ? " · " + location + zip : "");
        String profileUrl = "https://www.tailsurf.com/" + username;

        String html = "<!DOCTYPE html><html><head>"
                + "<meta charset='utf-8'/>"
                + "<title>" + title + "</title>"
                + "<meta property='og:type' content='profile'/>"
                + "<meta property='og:title' content='" + title.replace("'", "&#39;") + "'/>"
                + "<meta property='og:description' content='" + description.replace("'", "&#39;") + "'/>"
                + "<meta property='og:url' content='" + profileUrl + "'/>"
                + "<meta property='og:image' content='https://api.tailsurf.com/card/" + username + "'/>"
                + "<meta property='og:image:width' content='1200'/>"
                + "<meta property='og:image:height' content='630'/>"
                + "<meta name='twitter:card' content='summary_large_image'/>"
                + "<meta name='twitter:title' content='" + title.replace("'", "&#39;") + "'/>"
                + "<meta name='twitter:description' content='" + description.replace("'", "&#39;") + "'/>"
                + "<meta name='twitter:image' content='https://api.tailsurf.com/card/" + username + "'/>"
                + "<meta http-equiv='refresh' content='0;url=" + profileUrl + "'/>"
                + "</head><body><p>Redirecting to <a href='" + profileUrl + "'>" + name + " on tailsurf</a></p></body></html>";

        return ResponseEntity.ok(html);
    }

    private BufferedImage fetchPhoto(String profilePhoto) {
        if (profilePhoto == null || profilePhoto.isBlank()) return null;
        try {
            String photoUrl;
            if (profilePhoto.startsWith("http")) {
                photoUrl = profilePhoto;
            } else {
                photoUrl = s3Service.generatePresignedUrl(profilePhoto);
            }
            if (photoUrl == null) return null;
            java.net.http.HttpClient hc = java.net.http.HttpClient.newBuilder()
                    .connectTimeout(java.time.Duration.ofSeconds(10))
                    .followRedirects(java.net.http.HttpClient.Redirect.NORMAL).build();
            java.net.http.HttpRequest req = java.net.http.HttpRequest.newBuilder()
                    .uri(java.net.URI.create(photoUrl))
                    .timeout(java.time.Duration.ofSeconds(15)).GET().build();
            java.net.http.HttpResponse<byte[]> resp = hc.send(req, java.net.http.HttpResponse.BodyHandlers.ofByteArray());
            if (resp.statusCode() == 200 && resp.body().length > 0) {
                return ImageIO.read(new java.io.ByteArrayInputStream(resp.body()));
            }
        } catch (Exception e) { /* fall through to null */ }
        return null;
    }

    @GetMapping(value = "/card/{username}", produces = MediaType.IMAGE_JPEG_VALUE)
    public ResponseEntity<byte[]> generateCard(@PathVariable String username) {
        UserProfile u = userRepository.findByUserNameIgnoreCase(username);
        if (u == null) return ResponseEntity.notFound().build();

        try {
            String name = ((u.getFirstName() != null ? u.getFirstName() : "") + " " + (u.getLastName() != null ? u.getLastName() : "")).trim();
            String city = u.getCity() != null ? u.getCity() : "";
            String state = u.getState() != null ? u.getState() : "";
            String zip = u.getZipCode() != null ? " " + u.getZipCode() : "";
            String location = !city.isEmpty() ? city + ", " + state + zip : "";

            BufferedImage img = new BufferedImage(1200, 630, BufferedImage.TYPE_INT_RGB);
            Graphics2D g = img.createGraphics();
            g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);

            // White background
            g.setColor(Color.WHITE);
            g.fillRect(0, 0, 1200, 630);

            // Green accent bar at top
            g.setColor(new Color(67, 98, 61));
            g.fillRect(0, 0, 1200, 6);

            // Profile photo — large, centered
            int photoSize = 180;
            int photoCx = 600;
            int photoCy = 200;
            BufferedImage photo = fetchPhoto(u.getProfilePhoto());
            if (photo != null) {
                BufferedImage circle = new BufferedImage(photoSize, photoSize, BufferedImage.TYPE_INT_ARGB);
                Graphics2D cg = circle.createGraphics();
                cg.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
                cg.setClip(new Ellipse2D.Float(0, 0, photoSize, photoSize));
                int pw = photo.getWidth(), ph = photo.getHeight();
                int pmin = Math.min(pw, ph);
                cg.drawImage(photo, 0, 0, photoSize, photoSize, (pw - pmin) / 2, (ph - pmin) / 2, (pw + pmin) / 2, (ph + pmin) / 2, null);
                cg.dispose();
                g.drawImage(circle, photoCx - photoSize / 2, photoCy - photoSize / 2, null);
                // Border ring
                g.setColor(new Color(67, 98, 61));
                g.setStroke(new BasicStroke(4));
                g.drawOval(photoCx - photoSize / 2 - 4, photoCy - photoSize / 2 - 4, photoSize + 8, photoSize + 8);
            } else {
                // Initials circle
                g.setColor(new Color(67, 98, 61, 30));
                g.fillOval(photoCx - photoSize / 2, photoCy - photoSize / 2, photoSize, photoSize);
                g.setColor(new Color(67, 98, 61));
                g.setFont(new Font("SansSerif", Font.BOLD, 60));
                String initials = name.isEmpty() ? "?" : String.valueOf(name.charAt(0));
                FontMetrics ifm = g.getFontMetrics();
                g.drawString(initials, photoCx - ifm.stringWidth(initials) / 2, photoCy + ifm.getAscent() / 3);
            }

            // Name — centered below photo
            g.setFont(new Font("SansSerif", Font.BOLD, 36));
            g.setColor(new Color(30, 30, 30));
            FontMetrics nfm = g.getFontMetrics();
            g.drawString(name, photoCx - nfm.stringWidth(name) / 2, 328);

            // Location — centered below name
            if (!location.isEmpty()) {
                g.setFont(new Font("SansSerif", Font.PLAIN, 18));
                g.setColor(new Color(120, 120, 120));
                FontMetrics lfm = g.getFontMetrics();
                g.drawString(location, photoCx - lfm.stringWidth(location) / 2, 360);
            }

            // Bio — centered, wrapped
            String bio = u.getBio() != null ? u.getBio() : "";
            if (bio.length() > 200) bio = bio.substring(0, 200) + "...";
            if (!bio.isEmpty()) {
                g.setFont(new Font("SansSerif", Font.PLAIN, 16));
                g.setColor(new Color(100, 100, 100));
                FontMetrics bfm = g.getFontMetrics();
                String[] words = bio.split(" ");
                java.util.List<String> lines = new java.util.ArrayList<>();
                StringBuilder line = new StringBuilder();
                int maxW = 700;
                for (String w : words) {
                    if (bfm.stringWidth(line + w) > maxW && line.length() > 0) {
                        lines.add(line.toString().trim());
                        line = new StringBuilder();
                    }
                    line.append(w).append(" ");
                }
                if (line.length() > 0) lines.add(line.toString().trim());
                int bioY = 400;
                for (int i = 0; i < Math.min(lines.size(), 3); i++) {
                    String l = lines.get(i);
                    if (i == 2 && lines.size() > 3) l = l + "...";
                    g.drawString(l, photoCx - bfm.stringWidth(l) / 2, bioY + i * 24);
                }
            }

            // Services pills — centered row
            List<ServiceItem> services = u.getServiceCatalog();
            if (services != null && !services.isEmpty()) {
                g.setFont(new Font("SansSerif", Font.PLAIN, 14));
                FontMetrics sfm = g.getFontMetrics();
                int count = Math.min(services.size(), 4);
                int pillH = 30;
                int pillGap = 10;
                int totalW = 0;
                int[] pillWidths = new int[count];
                for (int i = 0; i < count; i++) {
                    String sName = services.get(i).getServiceName() != null ? services.get(i).getServiceName() : "";
                    pillWidths[i] = sfm.stringWidth(sName) + 24;
                    totalW += pillWidths[i];
                }
                totalW += (count - 1) * pillGap;
                int px = photoCx - totalW / 2;
                int py = 500;
                for (int i = 0; i < count; i++) {
                    String sName = services.get(i).getServiceName() != null ? services.get(i).getServiceName() : "";
                    g.setColor(new Color(67, 98, 61, 20));
                    g.fill(new RoundRectangle2D.Float(px, py, pillWidths[i], pillH, 15, 15));
                    g.setColor(new Color(67, 98, 61));
                    g.drawString(sName, px + 12, py + 20);
                    px += pillWidths[i] + pillGap;
                }
            }

            // Bottom bar
            g.setFont(new Font("SansSerif", Font.PLAIN, 13));
            g.setColor(new Color(180, 180, 180));
            String url = "tailsurf.com/" + username;
            FontMetrics ufm = g.getFontMetrics();
            g.drawString(url, photoCx - ufm.stringWidth(url) / 2, 580);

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
