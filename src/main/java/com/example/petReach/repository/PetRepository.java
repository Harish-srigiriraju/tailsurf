package com.example.petReach.repository;

import com.example.petReach.entity.Pet;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PetRepository extends JpaRepository<Pet, Long> {
    List<Pet> findByClientIdAndArchivedFalse(Long clientId);
    List<Pet> findBySitterUserIdAndArchivedFalse(Long sitterUserId);
    List<Pet> findByClientId(Long clientId);
    void deleteByClientId(Long clientId);
}
