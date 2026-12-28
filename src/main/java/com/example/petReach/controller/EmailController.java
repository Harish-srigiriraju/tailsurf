package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.service.EmailService;
import com.example.petReach.service.UserProfileServiceImpl;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/email")
@RequiredArgsConstructor          // Lombok generates constructor for final fields
@Slf4j
@Validated                        // enables @Email / @NotBlank validation
public class EmailController {

    private final EmailService emailService;
    private final UserProfileServiceImpl userProfileService;
    private final com.example.petReach.service.CaptchaService captchaService;

    /** DTO used only for request payload */
    public static record EmailRequest(
            @Email(message = "Invalid recipient address")
            String to,
            @NotBlank(message = "Subject cannot be blank")
            String subject,
            @NotBlank(message = "Body cannot be blank")
            String body) {}

    public static record ContactEmailRequest(
            @NotBlank(message = "Name cannot be blank")
            String name,

            @Email(message = "Invalid recipient address")
            @NotBlank(message = "Email cannot be blank")
            String email,

            @NotBlank(message = "Message body cannot be blank")
            String message
    ) {}


    // Disabled — was an open email relay for any authenticated user
    // @PostMapping("/send")
    // public ResponseEntity<String> sendMail(@RequestBody @Validated EmailRequest req) { ... }
    @PostMapping("/contact/{id}")
    public ResponseEntity<String> sendContactMail(@PathVariable Long id,
            @RequestBody @Validated ContactEmailRequest req,
            @RequestHeader(value = "X-Captcha-Token", required = false) String captchaToken) {
        if (!captchaService.verify(captchaToken)) {
            return ResponseEntity.badRequest().body("Please complete the captcha and try again");
        }
        UserProfile up = userProfileService.findByIdUserProfile(id);
        try {
            Boolean contactNotifs = up.getEmailContactNotifications();
            if (contactNotifs != null && !contactNotifs) {
                return ResponseEntity.ok("Message received");
            }
            String sitterName = up.getFirstName() != null ? up.getFirstName() : "your profile";
            String subject = sitterName + " — New message from " + req.name();
            String message = "Message from " + req.name() + " (" + req.email() + "):\n\n" + req.message();
            emailService.sendEmail(up.getEmail(), subject, message);
            return ResponseEntity.ok("Mail sent successfully to %s".formatted(req.email()));
        } catch (Exception ex) {
            log.error("Failed to send mail", ex);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Couldn't send your message. Please try again.");
        }
    }

}
