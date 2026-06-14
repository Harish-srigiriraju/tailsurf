package com.example.petReach.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Getter
@Setter
@Entity
public class UserProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String profilePhoto;
    private String firstName;
//    private String userName;
    private String lastName;
    private String email;
    @JsonIgnore
    private String password;
    private String phone;
    private String city;
    private String state;
    private String zipCode;
    private String bio;
    @JsonIgnore
    private String couponCode;
    private Boolean isFoundingSitter = false;
    @JsonIgnore
    private String planType = "free";
    @JsonIgnore
    private Boolean planCancelled = false;
    @JsonIgnore
    private LocalDate planExpiresAt;
    private Integer profileViews = 0;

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
    private List<String> roles;
}
