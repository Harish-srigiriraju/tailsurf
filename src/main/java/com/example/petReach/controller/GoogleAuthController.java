package com.example.petReach.controller;

import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.service.UserProfileDetailsServiceImpl;
import com.example.petReach.utilis.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.UUID;

@RestController
@RequestMapping("/auth/google")
@RequiredArgsConstructor
@Slf4j
public class GoogleAuthController {
    private final RestTemplate restTemplate;
    private final UserProfileDetailsServiceImpl userDetailsService;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    @Value("${spring.security.oauth2.client.registration.google.client-id}")
    private String clientId;
    @Value("${spring.security.oauth2.client.registration.google.client-secret}")
    private String clientSecret;
    @Value("${spring.security.oauth2.client.registration.google.redirect-uri}")
    private String redirectUri;

    @GetMapping("/callback")
    public ResponseEntity<Map<String,String>> handleGoogleCallback(@RequestParam String code) {

        String idToken = exchangeCodeForIdToken(code);
        Map<String,Object> userInfo = verifyIdToken(idToken);

        String email = (String) userInfo.get("email");
        String firstName = (String) userInfo.get("given_name");
        String lastName = (String) userInfo.get("family_name");

        CreateLocalUser(email,firstName,lastName);

        String jwt = jwtUtil.generateToken(email);

        return ResponseEntity.ok(Map.of("token", jwt));
    }

    /* ---------- helper methods ---------- */

    private String exchangeCodeForIdToken(String code) {
        String tokenEndpoint = "https://oauth2.googleapis.com/token";

        MultiValueMap<String,String> body = new LinkedMultiValueMap<>();
        body.add("code", code);
        body.add("client_id", clientId);
        body.add("client_secret", clientSecret);
        body.add("redirect_uri", redirectUri);
        body.add("grant_type", "authorization_code");

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        Map<?,?> response = restTemplate.postForObject(tokenEndpoint,
                new HttpEntity<>(body, headers), Map.class);

        return (String) Objects.requireNonNull(response).get("id_token");
    }

    private Map<String,Object> verifyIdToken(String idToken) {
        String url = "https://oauth2.googleapis.com/tokeninfo?id_token=" + idToken;
        try {
            ResponseEntity<Map> resp = restTemplate.getForEntity(url, Map.class);
            return resp.getBody();
        } catch (HttpClientErrorException e) {
            log.error("Failed to verify id_token with Google: {}", e.getResponseBodyAsString());
            throw new IllegalStateException("Invalid Google token");
        }
    }


    private void CreateLocalUser(String email,String firstName,String lastName) {
        if (!userRepository.existsByEmail(email)) {
            UserProfile u = new UserProfile();
            u.setEmail(email);
//            u.setUserName(email);
            u.setFirstName(firstName);
            u.setLastName(lastName);
            u.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
            u.setRoles(List.of("USER"));
            userRepository.save(u);
        }
    }
}

