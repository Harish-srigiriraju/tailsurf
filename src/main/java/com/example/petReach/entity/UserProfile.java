package com.example.petReach.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Getter
@Setter
@Entity
@Table(name = "user_profile", indexes = {
    @Index(name = "idx_user_email", columnList = "email"),
    @Index(name = "idx_user_username", columnList = "userName")
})
public class UserProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String profilePhoto;
    private String firstName;
    @Column(unique = true)
    private String userName;
    private String lastName;
    private String email;
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;
    private String phone;
    private String city;
    private String state;
    private String zipCode;
    @Column(columnDefinition = "TEXT")
    private String bio;
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String couponCode;
    private Boolean isFoundingSitter = false;
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private String planType = "free";
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Boolean planCancelled = false;
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private LocalDate planExpiresAt;
    private Integer profileViews = 0;

    @JsonIgnore
    private String resetToken;
    @JsonIgnore
    private Long resetTokenExpiry;

    @ElementCollection
    @CollectionTable(name = "user_service_catalog", joinColumns = @JoinColumn(name = "user_id"))
    private List<ServiceItem> serviceCatalog;

    @ElementCollection
    private List<String> photoGallery;

    @OneToMany(cascade = CascadeType.ALL)
    private List<testimonials> testimonials;

    @Embedded
    private SocialMediaUrls socialMediaUrls;

    @ElementCollection
    private Map<String, String> availability;

    @JsonIgnore
    private String stripeCustomerId;
    @JsonIgnore
    private String stripeSubscriptionId;

    private String seoTitle;
    private String seoDescription;
    @Column(columnDefinition = "TEXT")
    private String sitterTerms;
    private Boolean showSitterTerms = false;
    private Boolean emailBookingNotifications = true;
    private Boolean emailContactNotifications = true;
    private Boolean unclaimed = false;
    private String claimToken;
    private String googleReviewUrl;
    private String reviewPreference = "tailsurf";

    @JsonIgnore
    private List<String> roles;
}
