package com.example.petReach.service;

import com.example.petReach.dto.ScheduleSlotWithClientResponseDto;
import com.example.petReach.entity.*;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ScheduleServiceImplTest {

    @Mock private ScheduleSlotRepository slotRepo;
    @Mock private UserRepository userRepo;
    @Mock private ClientRepository clientRepo;
    @Mock private EmailService emailService;

    @InjectMocks private ScheduleServiceImpl service;

    @Nested
    @DisplayName("createAvailableSlot")
    class CreateSlotTests {

        @Test
        @DisplayName("creates slot with valid data")
        void createsValidSlot() {
            UserProfile user = new UserProfile();
            user.setId(1L);
            when(userRepo.findById(1L)).thenReturn(Optional.of(user));

            ScheduleSlotWithClientResponseDto dto = new ScheduleSlotWithClientResponseDto();
            dto.setStartTime(LocalDateTime.of(2027, 1, 10, 9, 0));
            dto.setEndTime(LocalDateTime.of(2027, 1, 10, 10, 0));
            dto.setStatus(SlotStatus.AVAILABLE);
            dto.setTimeZone("America/New_York");

            when(slotRepo.save(any())).thenAnswer(inv -> {
                ScheduleSlot s = inv.getArgument(0);
                s.setId(100L);
                return s;
            });

            ScheduleSlot result = service.createAvailableSlot(1L, dto);
            assertEquals(1L, result.getUserProfileId());
            assertEquals(SlotStatus.AVAILABLE, result.getStatus());
            verify(slotRepo).save(any());
        }

        @Test
        @DisplayName("rejects end time before start time")
        void rejectsInvalidTimeRange() {
            UserProfile user = new UserProfile();
            user.setId(1L);
            when(userRepo.findById(1L)).thenReturn(Optional.of(user));

            ScheduleSlotWithClientResponseDto dto = new ScheduleSlotWithClientResponseDto();
            dto.setStartTime(LocalDateTime.of(2027, 1, 10, 10, 0));
            dto.setEndTime(LocalDateTime.of(2027, 1, 10, 9, 0));

            assertThrows(IllegalArgumentException.class, () -> service.createAvailableSlot(1L, dto));
        }

        @Test
        @DisplayName("throws for non-existent user")
        void throwsForMissingUser() {
            when(userRepo.findById(999L)).thenReturn(Optional.empty());
            ScheduleSlotWithClientResponseDto dto = new ScheduleSlotWithClientResponseDto();
            assertThrows(EntityNotFoundException.class, () -> service.createAvailableSlot(999L, dto));
        }

        @Test
        @DisplayName("defaults to AVAILABLE status when not specified")
        void defaultsToAvailable() {
            UserProfile user = new UserProfile();
            user.setId(1L);
            when(userRepo.findById(1L)).thenReturn(Optional.of(user));

            ScheduleSlotWithClientResponseDto dto = new ScheduleSlotWithClientResponseDto();
            dto.setStatus(null);
            when(slotRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            ScheduleSlot result = service.createAvailableSlot(1L, dto);
            assertEquals(SlotStatus.AVAILABLE, result.getStatus());
        }
    }

    @Nested
    @DisplayName("bookSlot")
    class BookSlotTests {

        @Test
        @DisplayName("books an available future slot")
        void booksAvailableSlot() {
            ScheduleSlot slot = new ScheduleSlot();
            slot.setId(1L);
            slot.setStatus(SlotStatus.AVAILABLE);
            slot.setStartTime(LocalDateTime.now().plusDays(1));
            slot.setUserProfileId(5L);

            UserProfile sitter = new UserProfile();
            sitter.setId(5L);
            sitter.setFirstName("Sarah");
            sitter.setEmail("sarah@test.com");

            Client client = new Client();
            client.setEmail("owner@test.com");
            client.setName("John");

            when(slotRepo.findByIdWithLock(1L)).thenReturn(Optional.of(slot));
            when(clientRepo.findByEmail("owner@test.com")).thenReturn(null);
            when(clientRepo.save(any())).thenAnswer(inv -> {
                Client c = inv.getArgument(0);
                c.setId(10L);
                return c;
            });
            when(slotRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(userRepo.findById(5L)).thenReturn(Optional.of(sitter));
            when(clientRepo.findById(10L)).thenReturn(Optional.of(client));

            ScheduleSlot result = service.bookSlot(1L, client);
            assertEquals(SlotStatus.APPOINTED, result.getStatus());
            assertEquals("customer", result.getBookingSource());
            assertNotNull(result.getCancelToken());
        }

        @Test
        @DisplayName("rejects booking on past slot")
        void rejectsPastSlot() {
            ScheduleSlot slot = new ScheduleSlot();
            slot.setId(1L);
            slot.setStatus(SlotStatus.AVAILABLE);
            slot.setStartTime(LocalDateTime.now().minusDays(1));

            when(slotRepo.findByIdWithLock(1L)).thenReturn(Optional.of(slot));

            Client client = new Client();
            client.setEmail("owner@test.com");

            assertThrows(IllegalStateException.class, () -> service.bookSlot(1L, client));
        }

        @Test
        @DisplayName("rejects booking on already booked slot")
        void rejectsBookedSlot() {
            ScheduleSlot slot = new ScheduleSlot();
            slot.setId(1L);
            slot.setStatus(SlotStatus.APPOINTED);
            slot.setStartTime(LocalDateTime.now().plusDays(1));

            when(slotRepo.findByIdWithLock(1L)).thenReturn(Optional.of(slot));

            Client client = new Client();
            client.setEmail("owner@test.com");

            assertThrows(IllegalStateException.class, () -> service.bookSlot(1L, client));
        }

        @Test
        @DisplayName("reuses existing client by email")
        void reusesExistingClient() {
            ScheduleSlot slot = new ScheduleSlot();
            slot.setId(1L);
            slot.setStatus(SlotStatus.AVAILABLE);
            slot.setStartTime(LocalDateTime.now().plusDays(1));
            slot.setUserProfileId(5L);

            Client existing = new Client();
            existing.setId(99L);
            existing.setEmail("returning@test.com");
            existing.setName("Return");

            UserProfile sitter = new UserProfile();
            sitter.setId(5L);
            sitter.setFirstName("Sarah");

            when(slotRepo.findByIdWithLock(1L)).thenReturn(Optional.of(slot));
            when(clientRepo.findByEmail("returning@test.com")).thenReturn(existing);
            when(slotRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(userRepo.findById(5L)).thenReturn(Optional.of(sitter));
            when(clientRepo.findById(99L)).thenReturn(Optional.of(existing));

            Client newClient = new Client();
            newClient.setEmail("returning@test.com");

            ScheduleSlot result = service.bookSlot(1L, newClient);
            assertEquals(99L, result.getClientId());
            verify(clientRepo, never()).save(any());
        }

        @Test
        @DisplayName("skips email for sample profile (ID 3)")
        void skipsEmailForSampleProfile() {
            ScheduleSlot slot = new ScheduleSlot();
            slot.setId(1L);
            slot.setStatus(SlotStatus.AVAILABLE);
            slot.setStartTime(LocalDateTime.now().plusDays(1));
            slot.setUserProfileId(3L);

            Client client = new Client();
            client.setEmail("owner@test.com");
            client.setName("Owner");

            when(slotRepo.findByIdWithLock(1L)).thenReturn(Optional.of(slot));
            when(clientRepo.findByEmail("owner@test.com")).thenReturn(null);
            when(clientRepo.save(any())).thenAnswer(inv -> {
                Client c = inv.getArgument(0);
                c.setId(10L);
                return c;
            });
            when(slotRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.bookSlot(1L, client);
            verify(emailService, never()).sendEmail(any(), any(), any());
        }
    }

    @Nested
    @DisplayName("updateSlot")
    class UpdateSlotTests {

        @Test
        @DisplayName("updates slot fields")
        void updatesFields() {
            ScheduleSlot existing = new ScheduleSlot();
            existing.setId(1L);
            existing.setStatus(SlotStatus.AVAILABLE);
            existing.setUserProfileId(5L);

            ScheduleSlot updated = new ScheduleSlot();
            updated.setStatus(SlotStatus.AVAILABLE);
            updated.setNote("Updated note");

            when(slotRepo.findById(1L)).thenReturn(Optional.of(existing));
            when(slotRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            ScheduleSlot result = service.updateSlot(1L, updated);
            assertEquals("Updated note", result.getNote());
        }

        @Test
        @DisplayName("sends cancellation email when status changes to CANCELLED")
        void sendsCancellationEmail() {
            ScheduleSlot existing = new ScheduleSlot();
            existing.setId(1L);
            existing.setStatus(SlotStatus.APPOINTED);
            existing.setUserProfileId(5L);
            existing.setClientId(10L);
            existing.setStartTime(LocalDateTime.of(2027, 1, 15, 14, 0));
            existing.setServiceType("Dog Walking");

            ScheduleSlot updated = new ScheduleSlot();
            updated.setStatus(SlotStatus.CANCELLED);

            UserProfile sitter = new UserProfile();
            sitter.setFirstName("Sarah");

            Client client = new Client();
            client.setEmail("owner@test.com");

            when(slotRepo.findById(1L)).thenReturn(Optional.of(existing));
            when(slotRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(userRepo.findById(5L)).thenReturn(Optional.of(sitter));
            when(clientRepo.findById(10L)).thenReturn(Optional.of(client));

            service.updateSlot(1L, updated);
            verify(emailService).sendEmail(eq("owner@test.com"), any(), any());
        }

        @Test
        @DisplayName("throws for non-existent slot")
        void throwsForMissingSlot() {
            when(slotRepo.findById(999L)).thenReturn(Optional.empty());
            ScheduleSlot updated = new ScheduleSlot();
            assertThrows(RuntimeException.class, () -> service.updateSlot(999L, updated));
        }
    }
}
