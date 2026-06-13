package com.example.petReach.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Setter
public class LoginResponse {
    private String jwtToken;
    private long userId;
    private String message;

}
