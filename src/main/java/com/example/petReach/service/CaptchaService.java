package com.example.petReach.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;

@Service
@Slf4j
public class CaptchaService {

    @Value("${hcaptcha.secret:}")
    private String hcaptchaSecret;

    private final HttpClient httpClient = HttpClient.newHttpClient();

    public boolean verify(String token) {
        if (hcaptchaSecret == null || hcaptchaSecret.isBlank()) {
            log.warn("hCaptcha secret not configured — skipping verification");
            return true;
        }
        if (token == null || token.isBlank()) {
            return false;
        }
        try {
            String body = "response=" + URLEncoder.encode(token, StandardCharsets.UTF_8)
                    + "&secret=" + URLEncoder.encode(hcaptchaSecret, StandardCharsets.UTF_8);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("https://api.hcaptcha.com/siteverify"))
                    .header("Content-Type", "application/x-www-form-urlencoded")
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            String responseBody = response.body();
            return responseBody.contains("\"success\":true") || responseBody.contains("\"success\": true");
        } catch (Exception e) {
            log.error("hCaptcha verification failed", e);
            return true;
        }
    }
}
