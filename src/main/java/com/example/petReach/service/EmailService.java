package com.example.petReach.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class EmailService {

    @Autowired
    private JavaMailSender javaMailSender;

    private static final String LEGAL_FOOTER = "\n\n---\n" +
            "IMPORTANT: This email was sent via Tailsurf (tailsurf.com), a software tool " +
            "used by pet sitters to manage their business. Tailsurf is NOT a party to any " +
            "pet care arrangement and does not provide, guarantee, insure, or endorse any " +
            "pet care services. Any agreement is solely between you and the pet sitter. " +
            "By engaging this pet sitter, you acknowledge that you have independently " +
            "evaluated their qualifications and accept all responsibility. " +
            "See tailsurf.com/terms for full Terms of Service.\n" +
            "© " + java.time.Year.now().getValue() + " TAILSURF LLC. All rights reserved.";

    /** Sanitize email fields to prevent header injection */
    private String sanitizeEmailField(String input) {
        if (input == null) return "";
        return input.replaceAll("[\\r\\n]", " ").trim();
    }

    public void sendEmail(String to, String subject, String body) {
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setTo(sanitizeEmailField(to));
            mail.setSubject(sanitizeEmailField(subject));
            mail.setText(sanitizeEmailField(body) + LEGAL_FOOTER);
            javaMailSender.send(mail);
        } catch (Exception e) {
            log.error("Exception while sendEmail ", e);
        }
    }

    public void sendPasswordResetEmail(String to, String subject, String body) {
        sendEmail(to, subject, body);
    }
}
