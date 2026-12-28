package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserProfileService;
import com.stripe.Stripe;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.exception.StripeException;
import com.stripe.model.*;
import com.stripe.model.checkout.Session;
import com.stripe.net.Webhook;
import com.stripe.param.CustomerCreateParams;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/api/stripe")
@RequiredArgsConstructor
public class StripeController {

    private final UserProfileService userProfileService;
    private final com.example.petReach.service.EmailService emailService;

    @Value("${stripe.secret-key}")
    private String stripeSecretKey;

    @Value("${stripe.webhook-secret}")
    private String webhookSecret;

    @Value("${stripe.pro-price-id}")
    private String proPriceId;

    @Value("${stripe.success-url}")
    private String successUrl;

    @Value("${stripe.cancel-url}")
    private String cancelUrl;

    @PostConstruct
    public void init() {
        if (stripeSecretKey != null && !stripeSecretKey.isEmpty()) {
            Stripe.apiKey = stripeSecretKey;
        }
    }

    @PostMapping("/checkout")
    public ResponseEntity<?> createCheckoutSession() {
        if (stripeSecretKey == null || stripeSecretKey.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Payments not configured yet"));
        }
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth == null) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            UserProfile user = userProfileService.getUserProfile(auth.getName());
            if (user == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");

            String customerId = user.getStripeCustomerId();
            if (customerId == null || customerId.isEmpty()) {
                CustomerCreateParams customerParams = CustomerCreateParams.builder()
                        .setEmail(user.getEmail())
                        .setName(user.getFirstName() + " " + user.getLastName())
                        .putMetadata("userId", String.valueOf(user.getId()))
                        .build();
                Customer customer = Customer.create(customerParams);
                customerId = customer.getId();
                user.setStripeCustomerId(customerId);
                userProfileService.updateUser(user.getId(), user);
            }

            com.stripe.param.checkout.SessionCreateParams params = com.stripe.param.checkout.SessionCreateParams.builder()
                    .setMode(com.stripe.param.checkout.SessionCreateParams.Mode.SUBSCRIPTION)
                    .setCustomer(customerId)
                    .setSuccessUrl(successUrl)
                    .setCancelUrl(cancelUrl)
                    .addLineItem(com.stripe.param.checkout.SessionCreateParams.LineItem.builder()
                            .setPrice(proPriceId)
                            .setQuantity(1L)
                            .build())
                    .setAllowPromotionCodes(true)
                    .putMetadata("userId", String.valueOf(user.getId()))
                    .build();

            Session session = Session.create(params);
            return ResponseEntity.ok(Map.of("url", session.getUrl()));
        } catch (StripeException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/portal")
    public ResponseEntity<?> createPortalSession() {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth == null) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            UserProfile user = userProfileService.getUserProfile(auth.getName());
            if (user == null || user.getStripeCustomerId() == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "No billing account found"));
            }

            com.stripe.param.billingportal.SessionCreateParams portalParams = com.stripe.param.billingportal.SessionCreateParams.builder()
                    .setCustomer(user.getStripeCustomerId())
                    .setReturnUrl(successUrl.replace("?payment=success", ""))
                    .build();

            com.stripe.model.billingportal.Session session =
                    com.stripe.model.billingportal.Session.create(portalParams);
            return ResponseEntity.ok(Map.of("url", session.getUrl()));
        } catch (StripeException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/webhook")
    public ResponseEntity<String> handleWebhook(
            @RequestBody String payload,
            @RequestHeader("Stripe-Signature") String sigHeader) {
        try {
            Event event = Webhook.constructEvent(payload, sigHeader, webhookSecret);
            String type = event.getType();

            if ("checkout.session.completed".equals(type)) {
                Session session = (Session) event.getDataObjectDeserializer()
                        .getObject().orElse(null);
                if (session != null) {
                    handleCheckoutCompleted(session);
                }
            } else if ("invoice.paid".equals(type)) {
                Invoice invoice = (Invoice) event.getDataObjectDeserializer()
                        .getObject().orElse(null);
                if (invoice != null) {
                    handleInvoicePaid(invoice);
                }
            } else if ("invoice.payment_failed".equals(type)) {
                Invoice invoice = (Invoice) event.getDataObjectDeserializer()
                        .getObject().orElse(null);
                if (invoice != null) {
                    handlePaymentFailed(invoice);
                }
            } else if ("customer.subscription.deleted".equals(type)) {
                Subscription subscription = (Subscription) event.getDataObjectDeserializer()
                        .getObject().orElse(null);
                if (subscription != null) {
                    handleSubscriptionCancelled(subscription);
                }
            }

            return ResponseEntity.ok("OK");
        } catch (SignatureVerificationException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid signature");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Webhook error");
        }
    }

    private void handleCheckoutCompleted(Session session) {
        String customerId = session.getCustomer();
        String subscriptionId = session.getSubscription();
        UserProfile user = userProfileService.findByStripeCustomerId(customerId);
        if (user != null) {
            user.setStripeSubscriptionId(subscriptionId);
            user.setPlanType("pro");
            user.setPlanCancelled(false);
            user.setPlanExpiresAt(LocalDate.now().plusMonths(1));
            userProfileService.updateUser(user.getId(), user);

            String name = user.getFirstName() != null ? user.getFirstName() : "there";
            emailService.sendEmail(user.getEmail(),
                "Welcome to Tailsurf Pro!",
                "Hi " + name + ",\n\n"
                + "Your upgrade to Tailsurf Pro is confirmed!\n\n"
                + "You now have access to:\n"
                + "- Online request calendar\n"
                + "- One-click invoicing\n"
                + "- Unlimited photo gallery\n"
                + "- Profile analytics\n"
                + "- Email notifications\n\n"
                + "Manage your subscription anytime at www.tailsurf.com/dashboard/settings\n\n"
                + "Thank you for choosing Tailsurf Pro!");
        }
    }

    private void handleInvoicePaid(Invoice invoice) {
        String customerId = invoice.getCustomer();
        UserProfile user = userProfileService.findByStripeCustomerId(customerId);
        if (user != null && "pro".equals(user.getPlanType())) {
            user.setPlanExpiresAt(LocalDate.now().plusMonths(1));
            user.setPlanCancelled(false);
            userProfileService.updateUser(user.getId(), user);

            String name = user.getFirstName() != null ? user.getFirstName() : "there";
            emailService.sendEmail(user.getEmail(),
                "Tailsurf Pro — Payment confirmed",
                "Hi " + name + ",\n\n"
                + "Your Tailsurf Pro subscription has been renewed successfully.\n\n"
                + "Next billing date: " + LocalDate.now().plusMonths(1) + "\n\n"
                + "You can manage your subscription anytime at www.tailsurf.com/dashboard/settings\n\n"
                + "Thank you for being a Pro member!");
        }
    }

    private void handlePaymentFailed(Invoice invoice) {
        String customerId = invoice.getCustomer();
        UserProfile user = userProfileService.findByStripeCustomerId(customerId);
        if (user != null) {
            user.setPlanCancelled(true);
            userProfileService.updateUser(user.getId(), user);

            String name = user.getFirstName() != null ? user.getFirstName() : "there";
            emailService.sendEmail(user.getEmail(),
                "Tailsurf Pro — Payment issue",
                "Hi " + name + ",\n\n"
                + "We were unable to process your Tailsurf Pro payment.\n\n"
                + "To keep your Pro features active, please update your payment method:\n"
                + "www.tailsurf.com/dashboard/settings (Manage Plan section)\n\n"
                + "If we can't collect payment, your account will be downgraded to the Free plan "
                + "and you'll lose access to your request calendar, invoicing, and analytics.\n\n"
                + "Need help? Reply to this email or contact info.tailsurf@gmail.com");
        }
    }

    private void handleSubscriptionCancelled(Subscription subscription) {
        String customerId = subscription.getCustomer();
        UserProfile user = userProfileService.findByStripeCustomerId(customerId);
        if (user != null) {
            user.setPlanType("free");
            user.setPlanCancelled(false);
            user.setStripeSubscriptionId(null);
            userProfileService.updateUser(user.getId(), user);

            String name = user.getFirstName() != null ? user.getFirstName() : "there";
            emailService.sendEmail(user.getEmail(),
                "Tailsurf — Your plan has been changed to Free",
                "Hi " + name + ",\n\n"
                + "Your Tailsurf Pro subscription has ended. Your account has been moved to the Free plan.\n\n"
                + "What you still have:\n"
                + "- Your profile page (tailsurf.com/" + (user.getUserName() != null ? user.getUserName() : "your-page") + ")\n"
                + "- Services and pricing list\n"
                + "- Contact form\n\n"
                + "What you've lost access to:\n"
                + "- Request calendar\n"
                + "- Invoicing\n"
                + "- Analytics\n"
                + "- Unlimited photos (limited to 4)\n\n"
                + "You can upgrade again anytime at www.tailsurf.com/dashboard/settings\n\n"
                + "We hope to see you back on Pro soon!");
        }
    }
}
