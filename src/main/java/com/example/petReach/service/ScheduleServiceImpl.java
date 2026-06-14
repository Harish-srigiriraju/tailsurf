package com.example.petReach.service;

import com.example.petReach.dto.ScheduleSlotWithClientResponseDto;
import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.SlotStatus;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.ScheduleService;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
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
public class ScheduleServiceImpl implements ScheduleService {

    private final ScheduleSlotRepository slotRepo;
    private final UserRepository userRepo;
    private final ClientRepository clientRepo;

    public ScheduleServiceImpl(ScheduleSlotRepository slotRepo, UserRepository userRepo, ClientRepository clientRepo) {
        this.slotRepo = slotRepo;
        this.userRepo = userRepo;
        this.clientRepo = clientRepo;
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
            Client existingClient = clientRepo.findByEmail(clientData.getEmail());
            if (existingClient != null) {
                slot.setClientId(existingClient.getId());
            } else {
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

        Client existingClient = clientRepo.findByEmail(clientData.getEmail());
        if (existingClient != null) {
            slot.setClientId(existingClient.getId());
        } else {
            Client savedClient = clientRepo.save(clientData);
            slot.setClientId(savedClient.getId());
        }

        slot.setStatus(SlotStatus.APPOINTED);
        slot.setBookingSource("customer");
        return slotRepo.save(slot);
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

        if (updatedSlot.getStatus() != null && !updatedSlot.getStatus().equals(existing.getStatus())) {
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

        if (updatedSlot.getUserProfileId() != null && !updatedSlot.getUserProfileId().equals(existing.getUserProfileId())) {
            existing.setUserProfileId(updatedSlot.getUserProfileId());
        }

        if (updatedSlot.getClientId() != null && !updatedSlot.getClientId().equals(existing.getClientId())) {
            existing.setClientId(updatedSlot.getClientId());
        }

        return slotRepo.save(existing);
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
        return s.charAt(0) + s.substring(1).toLowerCase();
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