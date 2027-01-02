package com.example.petReach.repository;

import com.example.petReach.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClientRepository extends JpaRepository<Client, Long> {
    Client findByEmail(String email);
    Client findByEmailAndSitterUserId(String email, Long sitterUserId);
    List<Client> findBySitterUserIdAndArchivedFalse(Long sitterUserId);
    List<Client> findBySitterUserId(Long sitterUserId);
    long countBySitterUserId(Long sitterUserId);
}
