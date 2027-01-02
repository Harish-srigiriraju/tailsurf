package com.example.petReach.service;

import com.example.petReach.dto.ScheduleSlotWithClientResponseDto;
import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.SlotStatus;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.entity.Pet;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.PetRepository;
import com.example.petReach.repository.ScheduleService;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Slf4j
public class ScheduleServiceImpl implements ScheduleService {

    private final ScheduleSlotRepository slotRepo;
    private final UserRepository userRepo;
    private final ClientRepository clientRepo;
    private final PetRepository petRepo;
    private final EmailService emailService;

    public ScheduleServiceImpl(ScheduleSlotRepository slotRepo, UserRepository userRepo,
                                ClientRepository clientRepo, PetRepository petRepo, EmailService emailService) {
        this.slotRepo = slotRepo;
        this.userRepo = userRepo;
        this.clientRepo = clientRepo;
        this.petRepo = petRepo;
        this.emailService = emailService;
    }

    @Override
    public ScheduleSlot createAvailableSlot(Long userId, ScheduleSlotWithClientResponseDto slotDto) {
        UserProfile user = userRepo.findById(userId).orElseThrow(() -> new EntityNotFoundException("User not found"));

        if (slotDto.getStartTime() != null && slotDto.getEndTime() != null) {
            if (!slotDto.getEndTime().isAfter(slotDto.getStartTime())) {
                throw new IllegalArgumentException("End time must be after start time");
            }
        }

        ScheduleSlot slot = new ScheduleSlot();
        slot.setStartTime(slotDto.getStartTime());
        slot.setEndTime(slotDto.getEndTime());
        slot.setStatus(slotDto.getStatus() != null ? slotDto.getStatus() : SlotStatus.AVAILABLE);
        slot.setAdditionalStatus(slotDto.getAdditionalStatus());
        slot.setTimeZone(slotDto.getTimeZone());
        slot.setServiceType(slotDto.getServiceType());
        slot.setPricingType(slotDto.getPricingType());
        slot.setNote(slotDto.getNote());
        slot.setUserProfileId(user.getId());

        Client clientData = slotDto.getClient();
        if (clientData != null) {
            Client existingClient = clientRepo.findByEmailAndSitterUserId(clientData.getEmail(), user.getId());
            if (existingClient == null) {
                existingClient = clientRepo.findByEmail(clientData.getEmail());
            }
            if (existingClient != null) {
                if (existingClient.getSitterUserId() == null) {
                    existingClient.setSitterUserId(user.getId());
                    clientRepo.save(existingClient);
                }
                slot.setClientId(existingClient.getId());
            } else {
                clientData.setSitterUserId(user.getId());
                Client savedClient = clientRepo.save(clientData);
                slot.setClientId(savedClient.getId());
            }
            slot.setBookingSource("manual");
        }

        return slotRepo.save(slot);
    }

    @Transactional
    @Override
    public ScheduleSlot bookSlot(Long slotId, Client clientData) {
        ScheduleSlot slot = slotRepo.findByIdWithLock(slotId).orElseThrow(() -> new EntityNotFoundException("Slot not found"));

        if (slot.getStartTime().isBefore(LocalDateTime.now())) {
            throw new IllegalStateException("Cannot book a slot in the past");
        }

        if (slot.getStatus() != SlotStatus.AVAILABLE) {
            throw new IllegalStateException("Slot not available for booking.");
        }

        Long sitterId = slot.getUserProfileId();
        Client existingClient = clientRepo.findByEmailAndSitterUserId(clientData.getEmail(), sitterId);
        if (existingClient == null) {
            existingClient = clientRepo.findByEmail(clientData.getEmail());
        }
        if (existingClient != null) {
            if (existingClient.getSitterUserId() == null) {
                existingClient.setSitterUserId(sitterId);
                clientRepo.save(existingClient);
            }
            slot.setClientId(existingClient.getId());
        } else {
            clientData.setSitterUserId(sitterId);
            Client savedClient = clientRepo.save(clientData);
            slot.setClientId(savedClient.getId());
            existingClient = savedClient;
        }

        if (clientData.getPetName() != null && !clientData.getPetName().isBlank()) {
            List<Pet> existingPets = petRepo.findByClientIdAndArchivedFalse(existingClient.getId());
            boolean petExists = existingPets.stream()
                    .anyMatch(p -> clientData.getPetName().equalsIgnoreCase(p.getName()));
            if (!petExists) {
                Pet pet = new Pet();
                pet.setClientId(existingClient.getId());
                pet.setSitterUserId(sitterId);
                pet.setName(clientData.getPetName());
                pet.setSpecies(clientData.getPetType());
                petRepo.save(pet);
            }
        }

        slot.setStatus(SlotStatus.APPOINTED);
        slot.setBookingSource("customer");
        slot.setCancelToken(java.util.UUID.randomUUID().toString());
        ScheduleSlot savedSlot = slotRepo.save(slot);

        // Send booking notification emails
        try {
            UserProfile sitter = userRepo.findById(savedSlot.getUserProfileId()).orElse(null);
            Client bookedClient = clientRepo.findById(savedSlot.getClientId()).orElse(null);

            boolean isSampleProfile = savedSlot.getUserProfileId() != null && savedSlot.getUserProfileId().equals(3L);
            if (sitter != null && bookedClient != null && !isSampleProfile) {
                String sitterName = sitter.getFirstName() + (sitter.getLastName() != null ? " " + sitter.getLastName() : "");
                String clientName = bookedClient.getName();
                String serviceType = savedSlot.getServiceType() != null ? savedSlot.getServiceType() : "Not specified";
                String dateStr = savedSlot.getStartTime() != null ? savedSlot.getStartTime().format(DateTimeFormatter.ofPattern("EEEE, MMMM d, yyyy 'at' h:mm a")) : "Not specified";

                // Email to sitter (respects notification preferences)
                Boolean bookingNotifs = sitter.getEmailBookingNotifications();
                if (sitter.getEmail() != null && (bookingNotifs == null || bookingNotifs)) {
                    String sitterSubject = "New request from " + clientName;
                    String sitterBody = "Hey " + sitter.getFirstName() + ",\n\n"
                            + clientName + " sent you a request for " + serviceType + " on " + dateStr + ".\n\n"
                            + "Their email is " + bookedClient.getEmail()
                            + (bookedClient.getContactNumber() != null ? " and phone is " + bookedClient.getContactNumber() : "") + "."
                            + (bookedClient.getSpecialInstruction() != null && !bookedClient.getSpecialInstruction().isBlank()
                                ? " They added a note: \"" + bookedClient.getSpecialInstruction() + "\"" : "") + "\n\n"
                            + "You can manage your requests at www.tailsurf.com/dashboard/bookings\n\n"
                            + "tailsurf";
                    emailService.sendEmail(sitter.getEmail(), sitterSubject, sitterBody);
                }

                // Email to client
                if (bookedClient.getEmail() != null) {
                    String clientSubject = "Your request to " + sitterName;
                    String clientBody = "Hey " + clientName + ",\n\n"
                            + "Your request for " + serviceType + " on " + dateStr + " has been sent to " + sitterName + ". "
                            + "They'll get back to you directly.\n\n"
                            + "Need to cancel? Here's your link:\n"
                            + "https://www.tailsurf.com/booking/cancel/" + savedSlot.getCancelToken() + "\n\n"
                            + "This request is between you and " + sitterName + ". tailsurf is a software tool and is not part of this arrangement.";
                    emailService.sendEmail(bookedClient.getEmail(), clientSubject, clientBody);
                }
            }
        } catch (Exception e) {
            log.error("Failed to send booking notification emails", e);
        }

        return savedSlot;
    }

    @Override
    public ScheduleSlot updateSlot(Long id, ScheduleSlot updatedSlot) {
        ScheduleSlot existing = slotRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Slot not found"));

        if (updatedSlot.getStartTime() != null && !updatedSlot.getStartTime().equals(existing.getStartTime())) {
            existing.setStartTime(updatedSlot.getStartTime());
        }

        if (updatedSlot.getEndTime() != null && !updatedSlot.getEndTime().equals(existing.getEndTime())) {
            existing.setEndTime(updatedSlot.getEndTime());
        }

        boolean statusChangedToCancelled = false;
        if (updatedSlot.getStatus() != null && !updatedSlot.getStatus().equals(existing.getStatus())) {
            if (updatedSlot.getStatus() == SlotStatus.CANCELLED && existing.getStatus() != SlotStatus.CANCELLED) {
                statusChangedToCancelled = true;
            }
            existing.setStatus(updatedSlot.getStatus());
        }

        if (updatedSlot.getPricingType() != null && !updatedSlot.getPricingType().equals(existing.getPricingType())) {
            existing.setPricingType(updatedSlot.getPricingType());
        }

        if (updatedSlot.getServiceType() != null && !updatedSlot.getServiceType().equals(existing.getServiceType())) {
            existing.setServiceType(updatedSlot.getServiceType());
        }

        if (updatedSlot.getNote() != null && !updatedSlot.getNote().equals(existing.getNote())) {
            existing.setNote(updatedSlot.getNote());
        }

        if (updatedSlot.getAdditionalStatus() != null && !updatedSlot.getAdditionalStatus().equals(existing.getAdditionalStatus())) {
            existing.setAdditionalStatus(updatedSlot.getAdditionalStatus());
        }

        if (updatedSlot.getTimeZone() != null && !updatedSlot.getTimeZone().equals(existing.getTimeZone())) {
            existing.setTimeZone(updatedSlot.getTimeZone());
        }

        // userProfileId intentionally not updatable — slots cannot be reassigned

        if (updatedSlot.getClientId() != null && !updatedSlot.getClientId().equals(existing.getClientId())) {
            existing.setClientId(updatedSlot.getClientId());
        }

        ScheduleSlot savedSlot = slotRepo.save(existing);

        // Send cancellation email if status changed to CANCELLED
        if (statusChangedToCancelled && savedSlot.getClientId() != null) {
            try {
                UserProfile sitter = userRepo.findById(savedSlot.getUserProfileId()).orElse(null);
                Client client = clientRepo.findById(savedSlot.getClientId()).orElse(null);

                if (sitter != null && client != null && client.getEmail() != null) {
                    String sitterName = sitter.getFirstName() + (sitter.getLastName() != null ? " " + sitter.getLastName() : "");
                    String serviceType = savedSlot.getServiceType() != null ? savedSlot.getServiceType() : "Not specified";
                    String dateStr = savedSlot.getStartTime() != null ? savedSlot.getStartTime().format(DateTimeFormatter.ofPattern("EEEE, MMMM d, yyyy 'at' h:mm a")) : "Not specified";

                    String subject = sitterName + " — Request cancelled";
                    String body = "Your request with " + sitterName + " has been cancelled.\n\n"
                            + "Service: " + serviceType + "\n"
                            + "Date: " + dateStr + "\n\n"
                            + "Please contact " + sitterName + " directly for questions.";
                    emailService.sendEmail(client.getEmail(), subject, body);
                }
            } catch (Exception e) {
                log.error("Failed to send cancellation notification email", e);
            }
        }

        return savedSlot;
    }

    @Override
    public void deleteSlot(Long id) {
        slotRepo.deleteById(id);
    }

    @Override
    public List<ScheduleSlot> getUserSchedule(Long userId) {
        UserProfile userProfile = userRepo.findById(userId).orElseThrow();
        return slotRepo.findByUserProfileId(userProfile.getId());
    }

    @Override
    public List<ScheduleSlotWithClientResponseDto> getUserSlotsByDate(Long userId, LocalDateTime date) {
        LocalDateTime startOfDay = date.toLocalDate().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1).minusNanos(1);

        List<ScheduleSlot> slots = slotRepo.findByUserProfileIdAndStartTimeBetween(userId, startOfDay, endOfDay);

        List<Long> clientIds = slots.stream()
                .map(ScheduleSlot::getClientId)
                .filter(Objects::nonNull)
                .distinct()
                .toList();

        Map<Long, Client> clientMap = clientRepo.findAllById(clientIds).stream()
                .collect(Collectors.toMap(Client::getId, Function.identity()));

        return slots.stream().map(slot -> {
            Client client = clientMap.get(slot.getClientId());
            return new ScheduleSlotWithClientResponseDto(
                    slot.getId(),
                    slot.getStartTime(),
                    slot.getEndTime(),
                    slot.getStatus(),
                    slot.getAdditionalStatus(),
                    slot.getTimeZone(),
                    slot.getServiceType(),
                    slot.getPricingType(),
                    slot.getNote(),
                    slot.getUserProfileId(),
                    client,
                    slot.getBookingSource()
            );
        }).collect(Collectors.toList());
    }

    private String capitalize(String s) {
        if (s == null || s.isEmpty()) return s;
        return Character.toUpperCase(s.charAt(0)) + s.substring(1).toLowerCase();
    }

    @Override
    public void generateSlotsFromAvailability(Long userId) {
        UserProfile user = userRepo.findById(userId).orElseThrow(() -> new EntityNotFoundException("User not found"));
        Map<String, String> availability = user.getAvailability();
        LocalDate startDate = LocalDate.now();
        LocalDate endDate = startDate.plusYears(1);

        for (LocalDate date = startDate; !date.isAfter(endDate); date = date.plusDays(1)) {
            String dayName = date.getDayOfWeek().toString(); // MONDAY, TUESDAY...
            String formattedDay = capitalize(dayName); // Make it like "Monday"

            if (availability.containsKey(formattedDay)) {
                String timeRange = availability.get(formattedDay);
                if (!timeRange.equalsIgnoreCase("Closed")) {
                    createSlotsForDay(user.getId(), date, timeRange);
                }
            }
        }
    }

    private void createSlotsForDay(Long userId, LocalDate date, String timeRange) {
        String[] parts = timeRange.split("-");
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("h:mm a", Locale.ENGLISH);
        LocalTime startTime = LocalTime.parse(parts[0].trim(), formatter);
        LocalTime endTime = LocalTime.parse(parts[1].trim(), formatter);

        int slotMinutes = 60; // You can make this configurable
        LocalTime current = startTime;

        while (current.plusMinutes(slotMinutes).compareTo(endTime) <= 0) {
            LocalDateTime start = date.atTime(current);
            LocalDateTime end = start.plusMinutes(slotMinutes);

            ScheduleSlot slot = new ScheduleSlot();
            slot.setUserProfileId(userId);
            slot.setStartTime(start);
            slot.setEndTime(end);
            slot.setStatus(SlotStatus.AVAILABLE);
            slotRepo.save(slot);

            current = current.plusMinutes(slotMinutes);
        }
    }
}