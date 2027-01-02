package com.example.petReach.controller;

import com.example.petReach.entity.Client;
import com.example.petReach.entity.Pet;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.entity.Vaccination;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.PetRepository;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import com.example.petReach.repository.VaccinationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/clients")
public class ClientManagementController {

    private final ClientRepository clientRepo;
    private final PetRepository petRepo;
    private final UserRepository userRepo;
    private final ScheduleSlotRepository slotRepo;
    private final VaccinationRepository vaccinationRepo;

    public ClientManagementController(ClientRepository clientRepo, PetRepository petRepo,
                                       UserRepository userRepo, ScheduleSlotRepository slotRepo,
                                       VaccinationRepository vaccinationRepo) {
        this.clientRepo = clientRepo;
        this.petRepo = petRepo;
        this.userRepo = userRepo;
        this.slotRepo = slotRepo;
        this.vaccinationRepo = vaccinationRepo;
    }

    private Long getAuthUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) return null;
        UserProfile user = userRepo.findByEmail(auth.getName());
        return user != null ? user.getId() : null;
    }

    private String sanitize(String input) {
        if (input == null) return null;
        return input.replaceAll("[<>\"']", "").trim();
    }

    // ─── Client endpoints ───

    @GetMapping
    public ResponseEntity<?> listClients() {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        List<Client> clients = clientRepo.findBySitterUserIdAndArchivedFalse(authId);
        List<Map<String, Object>> result = new ArrayList<>();

        for (Client c : clients) {
            Map<String, Object> clientMap = new LinkedHashMap<>();
            clientMap.put("id", c.getId());
            clientMap.put("name", c.getName());
            clientMap.put("email", c.getEmail());
            clientMap.put("contactNumber", c.getContactNumber());
            clientMap.put("address", c.getAddress());
            clientMap.put("emergencyContactName", c.getEmergencyContactName());
            clientMap.put("emergencyContactPhone", c.getEmergencyContactPhone());
            clientMap.put("accessNotes", c.getAccessNotes());
            clientMap.put("internalNotes", c.getInternalNotes());
            clientMap.put("createdAt", c.getCreatedAt());

            List<Pet> pets = petRepo.findByClientIdAndArchivedFalse(c.getId());
            clientMap.put("pets", pets);
            clientMap.put("petCount", pets.size());

            List<ScheduleSlot> bookings = slotRepo.findByClientIdOrderByStartTimeDesc(c.getId());
            clientMap.put("bookingCount", bookings.size());
            clientMap.put("lastBooking", bookings.isEmpty() ? null : bookings.get(0).getStartTime());

            result.add(clientMap);
        }

        return ResponseEntity.ok(result);
    }

    @GetMapping("/{clientId}")
    public ResponseEntity<?> getClient(@PathVariable Long clientId) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Client client = clientRepo.findById(clientId).orElse(null);
        if (client == null) return ResponseEntity.status(404).body("Client not found");
        if (!authId.equals(client.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("id", client.getId());
        result.put("name", client.getName());
        result.put("email", client.getEmail());
        result.put("contactNumber", client.getContactNumber());
        result.put("address", client.getAddress());
        result.put("petName", client.getPetName());
        result.put("petType", client.getPetType());
        result.put("emergencyContactName", client.getEmergencyContactName());
        result.put("emergencyContactPhone", client.getEmergencyContactPhone());
        result.put("accessNotes", client.getAccessNotes());
        result.put("internalNotes", client.getInternalNotes());
        result.put("createdAt", client.getCreatedAt());

        List<Pet> pets = petRepo.findByClientIdAndArchivedFalse(client.getId());
        result.put("pets", pets);

        List<ScheduleSlot> bookings = slotRepo.findByClientIdOrderByStartTimeDesc(client.getId());
        List<Map<String, Object>> bookingList = bookings.stream().map(s -> {
            Map<String, Object> b = new LinkedHashMap<>();
            b.put("id", s.getId());
            b.put("startTime", s.getStartTime());
            b.put("endTime", s.getEndTime());
            b.put("status", s.getStatus());
            b.put("serviceType", s.getServiceType());
            b.put("pricingType", s.getPricingType());
            b.put("note", s.getNote());
            return b;
        }).collect(Collectors.toList());
        result.put("bookings", bookingList);

        return ResponseEntity.ok(result);
    }

    @PostMapping
    public ResponseEntity<?> createClient(@RequestBody Client client) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        client.setId(null);
        client.setSitterUserId(authId);
        client.setName(sanitize(client.getName()));
        client.setEmail(sanitize(client.getEmail()));
        client.setContactNumber(sanitize(client.getContactNumber()));
        client.setAddress(sanitize(client.getAddress()));
        client.setEmergencyContactName(sanitize(client.getEmergencyContactName()));
        client.setEmergencyContactPhone(sanitize(client.getEmergencyContactPhone()));
        client.setAccessNotes(sanitize(client.getAccessNotes()));
        client.setInternalNotes(sanitize(client.getInternalNotes()));

        if (client.getEmail() != null && !client.getEmail().isBlank()) {
            Client existing = clientRepo.findByEmailAndSitterUserId(client.getEmail(), authId);
            if (existing != null) {
                return ResponseEntity.status(409).body("A client with this email already exists");
            }
        }

        Client saved = clientRepo.save(client);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{clientId}")
    public ResponseEntity<?> updateClient(@PathVariable Long clientId, @RequestBody Client updated) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Client existing = clientRepo.findById(clientId).orElse(null);
        if (existing == null) return ResponseEntity.status(404).body("Client not found");
        if (!authId.equals(existing.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        if (updated.getName() != null) existing.setName(sanitize(updated.getName()));
        if (updated.getEmail() != null) existing.setEmail(sanitize(updated.getEmail()));
        if (updated.getContactNumber() != null) existing.setContactNumber(sanitize(updated.getContactNumber()));
        if (updated.getAddress() != null) existing.setAddress(sanitize(updated.getAddress()));
        if (updated.getEmergencyContactName() != null) existing.setEmergencyContactName(sanitize(updated.getEmergencyContactName()));
        if (updated.getEmergencyContactPhone() != null) existing.setEmergencyContactPhone(sanitize(updated.getEmergencyContactPhone()));
        if (updated.getAccessNotes() != null) existing.setAccessNotes(sanitize(updated.getAccessNotes()));
        if (updated.getInternalNotes() != null) existing.setInternalNotes(sanitize(updated.getInternalNotes()));

        Client saved = clientRepo.save(existing);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{clientId}")
    public ResponseEntity<?> archiveClient(@PathVariable Long clientId) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Client existing = clientRepo.findById(clientId).orElse(null);
        if (existing == null) return ResponseEntity.status(404).body("Client not found");
        if (!authId.equals(existing.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        existing.setArchived(true);
        clientRepo.save(existing);

        List<Pet> pets = petRepo.findByClientId(clientId);
        pets.forEach(p -> p.setArchived(true));
        petRepo.saveAll(pets);

        return ResponseEntity.ok("Client archived");
    }

    // ─── Pet endpoints ───

    @GetMapping("/{clientId}/pets")
    public ResponseEntity<?> listPets(@PathVariable Long clientId) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Client client = clientRepo.findById(clientId).orElse(null);
        if (client == null) return ResponseEntity.status(404).build();
        if (!authId.equals(client.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        return ResponseEntity.ok(petRepo.findByClientIdAndArchivedFalse(clientId));
    }

    @PostMapping("/{clientId}/pets")
    public ResponseEntity<?> createPet(@PathVariable Long clientId, @RequestBody Pet pet) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Client client = clientRepo.findById(clientId).orElse(null);
        if (client == null) return ResponseEntity.status(404).body("Client not found");
        if (!authId.equals(client.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        pet.setId(null);
        pet.setClientId(clientId);
        pet.setSitterUserId(authId);
        pet.setName(sanitize(pet.getName()));
        pet.setSpecies(sanitize(pet.getSpecies()));
        pet.setBreed(sanitize(pet.getBreed()));
        pet.setWeight(sanitize(pet.getWeight()));
        pet.setGender(sanitize(pet.getGender()));
        pet.setVetName(sanitize(pet.getVetName()));
        pet.setVetPhone(sanitize(pet.getVetPhone()));
        pet.setMedications(sanitize(pet.getMedications()));
        pet.setAllergies(sanitize(pet.getAllergies()));
        pet.setFeedingSchedule(sanitize(pet.getFeedingSchedule()));
        pet.setSpecialNotes(sanitize(pet.getSpecialNotes()));
        pet.setBehaviorNotes(sanitize(pet.getBehaviorNotes()));

        Pet saved = petRepo.save(pet);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{clientId}/pets/{petId}")
    public ResponseEntity<?> updatePet(@PathVariable Long clientId, @PathVariable Long petId, @RequestBody Pet updated) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Pet existing = petRepo.findById(petId).orElse(null);
        if (existing == null) return ResponseEntity.status(404).body("Pet not found");
        if (!authId.equals(existing.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        if (!clientId.equals(existing.getClientId())) return ResponseEntity.status(400).body("Pet does not belong to this client");

        if (updated.getName() != null) existing.setName(sanitize(updated.getName()));
        if (updated.getSpecies() != null) existing.setSpecies(sanitize(updated.getSpecies()));
        if (updated.getBreed() != null) existing.setBreed(sanitize(updated.getBreed()));
        if (updated.getWeight() != null) existing.setWeight(sanitize(updated.getWeight()));
        if (updated.getGender() != null) existing.setGender(sanitize(updated.getGender()));
        if (updated.getDateOfBirth() != null) existing.setDateOfBirth(updated.getDateOfBirth());
        if (updated.getSpayedNeutered() != null) existing.setSpayedNeutered(updated.getSpayedNeutered());
        if (updated.getVetName() != null) existing.setVetName(sanitize(updated.getVetName()));
        if (updated.getVetPhone() != null) existing.setVetPhone(sanitize(updated.getVetPhone()));
        if (updated.getMedications() != null) existing.setMedications(sanitize(updated.getMedications()));
        if (updated.getAllergies() != null) existing.setAllergies(sanitize(updated.getAllergies()));
        if (updated.getFeedingSchedule() != null) existing.setFeedingSchedule(sanitize(updated.getFeedingSchedule()));
        if (updated.getSpecialNotes() != null) existing.setSpecialNotes(sanitize(updated.getSpecialNotes()));
        if (updated.getBehaviorNotes() != null) existing.setBehaviorNotes(sanitize(updated.getBehaviorNotes()));
        if (updated.getFriendlyWithDogs() != null) existing.setFriendlyWithDogs(updated.getFriendlyWithDogs());
        if (updated.getFriendlyWithCats() != null) existing.setFriendlyWithCats(updated.getFriendlyWithCats());
        if (updated.getFriendlyWithChildren() != null) existing.setFriendlyWithChildren(updated.getFriendlyWithChildren());
        if (updated.getPhotoUrl() != null) existing.setPhotoUrl(sanitize(updated.getPhotoUrl()));

        Pet saved = petRepo.save(existing);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{clientId}/pets/{petId}")
    public ResponseEntity<?> archivePet(@PathVariable Long clientId, @PathVariable Long petId) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Pet existing = petRepo.findById(petId).orElse(null);
        if (existing == null) return ResponseEntity.status(404).body("Pet not found");
        if (!authId.equals(existing.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        existing.setArchived(true);
        petRepo.save(existing);
        return ResponseEntity.ok("Pet archived");
    }

    // ─── Vaccination endpoints ───

    @GetMapping("/{clientId}/pets/{petId}/vaccinations")
    public ResponseEntity<?> listVaccinations(@PathVariable Long clientId, @PathVariable Long petId) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Pet pet = petRepo.findById(petId).orElse(null);
        if (pet == null) return ResponseEntity.status(404).build();
        if (!authId.equals(pet.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        return ResponseEntity.ok(vaccinationRepo.findByPetId(petId));
    }

    @PostMapping("/{clientId}/pets/{petId}/vaccinations")
    public ResponseEntity<?> addVaccination(@PathVariable Long clientId, @PathVariable Long petId, @RequestBody Vaccination vax) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Pet pet = petRepo.findById(petId).orElse(null);
        if (pet == null) return ResponseEntity.status(404).body("Pet not found");
        if (!authId.equals(pet.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        vax.setId(null);
        vax.setPetId(petId);
        vax.setVaccineName(sanitize(vax.getVaccineName()));
        vax.setNotes(sanitize(vax.getNotes()));

        return ResponseEntity.ok(vaccinationRepo.save(vax));
    }

    @PutMapping("/{clientId}/pets/{petId}/vaccinations/{vaxId}")
    public ResponseEntity<?> updateVaccination(@PathVariable Long clientId, @PathVariable Long petId,
                                                @PathVariable Long vaxId, @RequestBody Vaccination updated) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Pet pet = petRepo.findById(petId).orElse(null);
        if (pet == null) return ResponseEntity.status(404).build();
        if (!authId.equals(pet.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Vaccination existing = vaccinationRepo.findById(vaxId).orElse(null);
        if (existing == null || !petId.equals(existing.getPetId())) return ResponseEntity.status(404).build();

        if (updated.getVaccineName() != null) existing.setVaccineName(sanitize(updated.getVaccineName()));
        if (updated.getDateGiven() != null) existing.setDateGiven(updated.getDateGiven());
        if (updated.getDueDate() != null) existing.setDueDate(updated.getDueDate());
        if (updated.getVerified() != null) existing.setVerified(updated.getVerified());
        if (updated.getNotes() != null) existing.setNotes(sanitize(updated.getNotes()));

        return ResponseEntity.ok(vaccinationRepo.save(existing));
    }

    @DeleteMapping("/{clientId}/pets/{petId}/vaccinations/{vaxId}")
    public ResponseEntity<?> deleteVaccination(@PathVariable Long clientId, @PathVariable Long petId, @PathVariable Long vaxId) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Pet pet = petRepo.findById(petId).orElse(null);
        if (pet == null) return ResponseEntity.status(404).build();
        if (!authId.equals(pet.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        vaccinationRepo.deleteById(vaxId);
        return ResponseEntity.ok("Vaccination record deleted");
    }

    // ─── Emergency care card ───

    @GetMapping("/{clientId}/pets/{petId}/emergency-card")
    public ResponseEntity<?> getEmergencyCard(@PathVariable Long clientId, @PathVariable Long petId) {
        Long authId = getAuthUserId();
        if (authId == null) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Client client = clientRepo.findById(clientId).orElse(null);
        if (client == null) return ResponseEntity.status(404).build();
        if (!authId.equals(client.getSitterUserId())) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();

        Pet pet = petRepo.findById(petId).orElse(null);
        if (pet == null) return ResponseEntity.status(404).build();

        Map<String, Object> card = new LinkedHashMap<>();
        card.put("petName", pet.getName());
        card.put("species", pet.getSpecies());
        card.put("breed", pet.getBreed());
        card.put("weight", pet.getWeight());
        card.put("dateOfBirth", pet.getDateOfBirth());
        card.put("medications", pet.getMedications());
        card.put("allergies", pet.getAllergies());
        card.put("feedingSchedule", pet.getFeedingSchedule());
        card.put("specialNotes", pet.getSpecialNotes());
        card.put("vetName", pet.getVetName());
        card.put("vetPhone", pet.getVetPhone());
        card.put("ownerName", client.getName());
        card.put("ownerPhone", client.getContactNumber());
        card.put("ownerEmail", client.getEmail());
        card.put("emergencyContactName", client.getEmergencyContactName());
        card.put("emergencyContactPhone", client.getEmergencyContactPhone());
        card.put("address", client.getAddress());

        return ResponseEntity.ok(card);
    }
}
