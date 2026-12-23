package com.example.petReach.service;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.repository.UserProfileService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class UserProfileServiceImpl implements UserProfileService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;


    public UserProfileServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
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
        if (updatedUserProfile.getEmail() != null) {
            existingUserProfile.setEmail(updatedUserProfile.getEmail());
        }
        if (updatedUserProfile.getPassword() != null) {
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
        // roles intentionally excluded — never settable via API

        return userRepository.save(existingUserProfile);
    }



    @Override
    public void deleteUser(Long id) {
        // Check if the user exists before deleting
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("UserProfile not found with id: " + id);
        }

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
    public UserProfile getUserProfile(String email){return userRepository.findByEmail(email);}
    @Override
    public UserProfile getUserProfileById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
