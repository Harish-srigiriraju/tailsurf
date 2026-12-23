package com.example.petReach.service;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserProfileDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;


    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        UserProfile userProfile = userRepository.findByEmail(email);
        if (userProfile != null) {
            return org.springframework.security.core.userdetails.User.builder()
                    .username(userProfile.getEmail())
                    .password(userProfile.getPassword())
                    .roles(userProfile.getRoles() != null ? userProfile.getRoles().toArray(new String[0]) : new String[]{"USER"})
                    .build();  // this is a valid UserDetails object
        }
        throw new UsernameNotFoundException("User not found with username: " + email);
    }

}
