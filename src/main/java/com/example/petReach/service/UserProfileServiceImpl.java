package com.example.petReach.service;

import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;
@Service
public class UserProfileServiceImpl implements UserProfileService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final ScheduleSlotRepository scheduleSlotRepository;
    private final InvoiceRepository invoiceRepository;
    private final ActivityLogRepository activityLogRepository;
    private final ErrorLogRepository errorLogRepository;
    private final ClientRepository clientRepository;

    public UserProfileServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder,
                                  ScheduleSlotRepository scheduleSlotRepository, InvoiceRepository invoiceRepository,
                                  ActivityLogRepository activityLogRepository, ErrorLogRepository errorLogRepository,
                                  ClientRepository clientRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.scheduleSlotRepository = scheduleSlotRepository;
        this.invoiceRepository = invoiceRepository;
        this.activityLogRepository = activityLogRepository;
        this.errorLogRepository = errorLogRepository;
        this.clientRepository = clientRepository;
    }

    @Override
    public UserProfile saveUser(UserProfile userProfile) {
        return userRepository.save(userProfile);
    }

    @Override
    public List<UserProfile> getAllUsers() {
        return userRepository.findAll();
    }
    @Override
    public UserProfile updateUser(Long id, UserProfile updatedUserProfile) {
        UserProfile existingUserProfile = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("UserProfile not found with id: " + id));

        if (updatedUserProfile.getFirstName() != null) {
            existingUserProfile.setFirstName(updatedUserProfile.getFirstName());
        }
        if (updatedUserProfile.getLastName() != null) {
            existingUserProfile.setLastName(updatedUserProfile.getLastName());
        }
        if (updatedUserProfile.getUserName() != null) {
            existingUserProfile.setUserName(updatedUserProfile.getUserName().trim().toLowerCase());
        }
        if (updatedUserProfile.getEmail() != null && !updatedUserProfile.getEmail().isBlank()) {
            existingUserProfile.setEmail(updatedUserProfile.getEmail());
        }
        if (updatedUserProfile.getPassword() != null && !updatedUserProfile.getPassword().isBlank() && !updatedUserProfile.getPassword().startsWith("$2a$")) {
            existingUserProfile.setPassword(passwordEncoder.encode(updatedUserProfile.getPassword()));
        }
        if (updatedUserProfile.getProfilePhoto() != null) {
            existingUserProfile.setProfilePhoto(updatedUserProfile.getProfilePhoto());
        }
        if (updatedUserProfile.getServiceCatalog() != null) {
            existingUserProfile.setServiceCatalog(updatedUserProfile.getServiceCatalog());
        }
        if (updatedUserProfile.getBio() != null) {
            existingUserProfile.setBio(updatedUserProfile.getBio());
        }
        if (updatedUserProfile.getSocialMediaUrls() != null) {
            existingUserProfile.setSocialMediaUrls(updatedUserProfile.getSocialMediaUrls());
        }
        if (updatedUserProfile.getCity() != null) {
            existingUserProfile.setCity(updatedUserProfile.getCity());
        }
        if (updatedUserProfile.getState() != null) {
            existingUserProfile.setState(updatedUserProfile.getState());
        }
        if (updatedUserProfile.getZipCode() != null) {
            existingUserProfile.setZipCode(updatedUserProfile.getZipCode());
        }
        if (updatedUserProfile.getAvailability() != null) {
            existingUserProfile.setAvailability(updatedUserProfile.getAvailability());
        }
        if (updatedUserProfile.getPhone() != null) {
            existingUserProfile.setPhone(updatedUserProfile.getPhone());
        }
        if (updatedUserProfile.getTestimonials() != null) {
            existingUserProfile.setTestimonials(updatedUserProfile.getTestimonials());
        }
        if (updatedUserProfile.getPhotoGallery() != null) {
            existingUserProfile.setPhotoGallery(updatedUserProfile.getPhotoGallery());
        }
        if (updatedUserProfile.getSeoTitle() != null) {
            existingUserProfile.setSeoTitle(updatedUserProfile.getSeoTitle());
        }
        if (updatedUserProfile.getSeoDescription() != null) {
            existingUserProfile.setSeoDescription(updatedUserProfile.getSeoDescription());
        }
        if (updatedUserProfile.getSitterTerms() != null) {
            existingUserProfile.setSitterTerms(updatedUserProfile.getSitterTerms());
        }
        if (updatedUserProfile.getShowSitterTerms() != null) {
            existingUserProfile.setShowSitterTerms(updatedUserProfile.getShowSitterTerms());
        }
        if (updatedUserProfile.getEmailBookingNotifications() != null) {
            existingUserProfile.setEmailBookingNotifications(updatedUserProfile.getEmailBookingNotifications());
        }
        if (updatedUserProfile.getEmailContactNotifications() != null) {
            existingUserProfile.setEmailContactNotifications(updatedUserProfile.getEmailContactNotifications());
        }
        // roles, planType, stripeIds intentionally excluded — never settable via API

        return userRepository.save(existingUserProfile);
    }



    @Override
    @Transactional
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("UserProfile not found with id: " + id);
        }

        List<ScheduleSlot> slots = scheduleSlotRepository.findByUserProfileId(id);
        List<Long> clientIds = slots.stream()
                .map(ScheduleSlot::getClientId)
                .filter(cid -> cid != null)
                .distinct()
                .collect(Collectors.toList());

        scheduleSlotRepository.deleteByUserProfileId(id);
        invoiceRepository.deleteByUserProfileId(id);
        activityLogRepository.deleteByUserId(id);
        errorLogRepository.deleteByUserId(id);
        clientRepository.deleteAllById(clientIds);
        userRepository.deleteById(id);
    }
    @Override
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }
    @Override
    public long countUsers() {
        return userRepository.count();
    }
    @Override
    public UserProfile findByIdUserProfile(Long id){return userRepository.getReferenceById(id);}
    @Override
    public UserProfile findByStripeCustomerId(String stripeCustomerId){return userRepository.findByStripeCustomerId(stripeCustomerId);}
    @Override
    public UserProfile getUserProfile(String email){return userRepository.findByEmail(email);}
    @Override
    public UserProfile getUserProfileById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
