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

        String zip = u.getZipCode() != null ? " " + u.getZipCode() : "";
        String title = name + " — Pet Sitter on tailsurf";
        String description = name + (!location.isEmpty() ? " · " + location + zip : "");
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

            // Background - purple
            g.setColor(new Color(101, 92, 188));
            g.fillRect(0, 0, 1200, 630);

            // RIGHT SIDE - services card
            g.setColor(new Color(212, 245, 159));
            g.fill(new RoundRectangle2D.Float(620, 30, 550, 570, 24, 24));

            g.setFont(new Font("SansSerif", Font.BOLD, 14));
            g.setColor(new Color(42, 74, 42));
            g.drawString("SERVICES", 650, 70);

            List<?> services = u.getServiceCatalog();
            if (services != null && !services.isEmpty()) {
                int count = Math.min(services.size(), 5);
                int cardTop = 85;
                int cardBottom = 560;
                int availableHeight = cardBottom - cardTop;
                int rowHeight = Math.min(80, (availableHeight - (count - 1) * 10) / count);
                int gap = (availableHeight - count * rowHeight) / Math.max(count, 1);

                for (int i = 0; i < count; i++) {
                    Object svc = services.get(i);
                    String sName = "";
                    String sPrice = "";
                    String sPriceType = "";
                    if (svc instanceof Map) {
                        @SuppressWarnings("unchecked") Map<String,Object> sMap = (Map<String,Object>) svc;
                        sName = String.valueOf(sMap.getOrDefault("serviceName", ""));
                        sPrice = "$" + sMap.getOrDefault("price", "");
                        sPriceType = String.valueOf(sMap.getOrDefault("priceType", ""));
                    }
                    int sy = cardTop + i * (rowHeight + gap);

                    g.setColor(new Color(250, 248, 240));
                    g.fill(new RoundRectangle2D.Float(650, sy, 490, rowHeight, 16, 16));

                    g.setFont(new Font("SansSerif", Font.BOLD, 20));
                    g.setColor(new Color(26, 26, 26));
                    g.drawString(sName, 680, sy + rowHeight / 2 + 7);

                    g.setFont(new Font("SansSerif", Font.BOLD, 18));
                    g.setColor(new Color(101, 92, 188));
                    FontMetrics pfm = g.getFontMetrics();
                    String priceStr = sPrice + "/" + sPriceType;
                    g.drawString(priceStr, 1120 - pfm.stringWidth(priceStr), sy + rowHeight / 2 + 7);
                }
            }

            g.setFont(new Font("SansSerif", Font.PLAIN, 13));
            g.setColor(new Color(100, 130, 90));
            g.drawString("tailsurf.com/" + username, 650, 580);

            // LEFT SIDE - profile photo
            int photoSize = 140;
            if (u.getProfilePhoto() != null && !u.getProfilePhoto().isBlank()) {
                String photoUrl = s3Service.generatePresignedUrl(u.getProfilePhoto());
                if (photoUrl != null) {
                    // Use HttpClient with timeout for reliable fetch
                    java.net.http.HttpClient hc = java.net.http.HttpClient.newBuilder()
                            .connectTimeout(java.time.Duration.ofSeconds(10)).build();
                    java.net.http.HttpRequest photoReq = java.net.http.HttpRequest.newBuilder()
                            .uri(java.net.URI.create(photoUrl))
                            .timeout(java.time.Duration.ofSeconds(15)).GET().build();
                    java.net.http.HttpResponse<byte[]> photoResp = hc.send(photoReq, java.net.http.HttpResponse.BodyHandlers.ofByteArray());
                    if (photoResp.statusCode() == 200 && photoResp.body().length > 0) {
                        BufferedImage photo = ImageIO.read(new java.io.ByteArrayInputStream(photoResp.body()));
                        if (photo != null) {
                            BufferedImage circle = new BufferedImage(photoSize, photoSize, BufferedImage.TYPE_INT_ARGB);
                            Graphics2D cg = circle.createGraphics();
                            cg.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
                            cg.setClip(new Ellipse2D.Float(0, 0, photoSize, photoSize));
                            int pw = photo.getWidth(), ph = photo.getHeight();
                            int pmin = Math.min(pw, ph);
                            cg.drawImage(photo, 0, 0, photoSize, photoSize, (pw-pmin)/2, (ph-pmin)/2, (pw+pmin)/2, (ph+pmin)/2, null);
                            cg.dispose();
                            g.drawImage(circle, 63, 63, null);
                        }
                    }
                }
            }
            // Lime ring around photo
            g.setColor(new Color(200, 241, 105));
            g.setStroke(new BasicStroke(5));
            g.drawOval(58, 58, photoSize + 10, photoSize + 10);

            // Name
            g.setFont(new Font("SansSerif", Font.BOLD, 36));
            g.setColor(Color.WHITE);
            g.drawString(name, 60, 260);

            // Location
            if (!location.isEmpty()) {
                g.setFont(new Font("SansSerif", Font.PLAIN, 18));
                g.setColor(new Color(200, 241, 105));
                g.drawString(location, 60, 290);
            }

            // Bio - word wrapped
            String bio = u.getBio() != null ? u.getBio() : "";
            if (bio.length() > 180) bio = bio.substring(0, 180) + "...";
            g.setFont(new Font("SansSerif", Font.PLAIN, 17));
            g.setColor(new Color(255, 255, 255, 200));
            String[] words = bio.split(" ");
            StringBuilder line = new StringBuilder();
            int ly = 330;
            for (String w : words) {
                if (g.getFontMetrics().stringWidth(line + w) > 500) {
                    g.drawString(line.toString().trim(), 60, ly);
                    line = new StringBuilder();
                    ly += 24;
                    if (ly > 500) break;
                }
                line.append(w).append(" ");
            }
            if (ly <= 500) g.drawString(line.toString().trim(), 60, ly);

            // CTA at bottom left
            g.setColor(new Color(200, 241, 105));
            g.fill(new RoundRectangle2D.Float(60, 540, 220, 44, 22, 22));
            g.setFont(new Font("SansSerif", Font.BOLD, 16));
            g.setColor(new Color(42, 62, 38));
            g.drawString("View full profile", 100, 568);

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
