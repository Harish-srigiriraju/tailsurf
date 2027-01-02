package com.example.petReach.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Getter @Setter
@JsonIgnoreProperties(ignoreUnknown = true)
@Table(name = "vaccination", indexes = {
    @Index(name = "idx_vaccination_pet_id", columnList = "petId")
})
public class Vaccination {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long petId;
    private String vaccineName;
    private LocalDate dateGiven;
    private LocalDate dueDate;
    private Boolean verified = false;
    private String notes;
}
