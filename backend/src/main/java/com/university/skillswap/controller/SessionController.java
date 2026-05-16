package com.university.skillswap.controller;

import com.university.skillswap.model.*;
import com.university.skillswap.model.enums.*;
import com.university.skillswap.repository.MessageRepository;
import com.university.skillswap.repository.SessionParticipantRepository;
import com.university.skillswap.service.AuthenticationService;
import com.university.skillswap.service.SessionService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/sessions")
@RequiredArgsConstructor
public class SessionController {

    private final SessionService sessionService;
    private final AuthenticationService authenticationService;
    private final SessionParticipantRepository participantRepository;
    private final MessageRepository messageRepository;

    @PostMapping
    public ResponseEntity<Map<String, Object>> createSession(@RequestBody CreateSessionRequest request) {
        LocalDateTime startTime = LocalDateTime.parse(request.getScheduledTime());
        LocalDateTime endTime = startTime.plusMinutes(request.getDurationMinutes());
        User currentUser = authenticationService.getCurrentUser();
        
        boolean isTutorPosting = currentUser.getId().equals(request.getTeacherId());

        Session session = sessionService.createSession(
                request.getTeacherId(),
                request.getSkillId(),
                SessionType.ONE_TO_ONE,
                startTime,
                endTime,
                BigDecimal.valueOf(1.0),
                null, 
                request.getNote(),
                PreferredMode.valueOf(request.getMode()),
                request.getMaxParticipants() != null ? request.getMaxParticipants() : 1);
        
        if (!isTutorPosting) {
            session.setStatus(SessionStatus.PENDING);
            sessionService.save(session);
            sessionService.bookSession(session.getId(), currentUser);
            
            if (request.getNote() != null && !request.getNote().trim().isEmpty()) {
                Message initialMessage = Message.builder()
                    .sender(currentUser)
                    .receiver(session.getOrganizer())
                    .session(session)
                    .content(request.getNote())
                    .isRead(false)
                    .build();
                messageRepository.save(initialMessage);
            }
        } else {
            session.setStatus(SessionStatus.PUBLISHED);
            sessionService.save(session);
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("id", session.getId());
        response.put("status", session.getStatus().name());
        response.put("message", "Session request created successfully!");
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<SessionResponse>> getMySessions() {
        User currentUser = authenticationService.getCurrentUser();
        return ResponseEntity.ok(sessionService.getSessionsForUser(currentUser.getId()).stream()
                .map(s -> mapToResponse(s, currentUser.getId()))
                .toList());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<SessionResponse>> getUserSessions(@PathVariable Long userId) {
        return ResponseEntity.ok(sessionService.getSessionsForUser(userId).stream()
                .map(this::mapToResponse)
                .toList());
    }

    @PatchMapping("/{sessionId}/status")
    public ResponseEntity<SessionResponse> updateStatus(@PathVariable Long sessionId,
            @RequestParam SessionStatus status) {
        return ResponseEntity.ok(mapToResponse(sessionService.updateStatus(sessionId, status)));
    }

    @PostMapping("/{sessionId}/book")
    public ResponseEntity<Void> bookSession(@PathVariable Long sessionId) {
        User currentUser = authenticationService.getCurrentUser();
        sessionService.bookSession(sessionId, currentUser);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{sessionId}/complete")
    public ResponseEntity<Void> completeSession(@PathVariable Long sessionId) {
        sessionService.completeSession(sessionId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/moderation-queue")
    @PreAuthorize("hasRole('UNIVERSITY_ADMIN')")
    public ResponseEntity<List<SessionResponse>> getModerationQueue() {
        return ResponseEntity.ok(sessionService.getSessionsByStatus(SessionStatus.AWAITING_MODERATION).stream()
                .map(this::mapToResponse)
                .toList());
    }

    @GetMapping("/explore")
    public ResponseEntity<List<SessionResponse>> getAvailableSessions() {
        User currentUser = authenticationService.getCurrentUser();
        return ResponseEntity.ok(sessionService.getAvailableSessions().stream()
                .map(s -> mapToResponse(s, currentUser != null ? currentUser.getId() : -1L))
                .toList());
    }

    @PatchMapping("/{sessionId}/approve")
    @PreAuthorize("hasRole('UNIVERSITY_ADMIN')")
    public ResponseEntity<SessionResponse> approveSession(@PathVariable Long sessionId) {
        return ResponseEntity.ok(mapToResponse(sessionService.approveSession(sessionId)));
    }

    @PatchMapping("/{sessionId}/reject")
    @PreAuthorize("hasRole('UNIVERSITY_ADMIN')")
    public ResponseEntity<SessionResponse> rejectSession(@PathVariable Long sessionId, @RequestParam String reason) {
        return ResponseEntity.ok(mapToResponse(sessionService.rejectSession(sessionId, reason)));
    }

    private SessionResponse mapToResponse(Session session, Long currentUserId) {
        SessionResponse response = new SessionResponse();
        response.setId(session.getId());
        response.setTitle(session.getTitle());
        response.setDescription(session.getDescription());
        response.setNote(session.getDescription());
        response.setSkillId(session.getSkill().getId());
        response.setSkillTitle(session.getSkill().getName());
        response.setTeacherId(session.getOrganizer().getId());
        response.setTeacherName(session.getOrganizer().getFullName());

        List<SessionParticipant> participants = participantRepository.findBySession(session);
        SessionParticipant learnerParticipant = participants.stream()
            .filter(p -> !p.getUser().getId().equals(session.getOrganizer().getId()))
            .findFirst()
            .orElse(null);

        if (learnerParticipant != null) {
            response.setLearnerId(learnerParticipant.getUser().getId());
            response.setLearnerName(learnerParticipant.getUser().getFullName());
        } else {
            response.setLearnerName("No learner assigned");
        }

        response.setScheduledTime(session.getStartTime());
        
        Integer duration = session.getDurationMinutes();
        if (duration == null && session.getStartTime() != null && session.getEndTime() != null) {
            duration = (int) Duration.between(session.getStartTime(), session.getEndTime()).toMinutes();
        }
        response.setDurationMinutes(duration);
        
        response.setStatus(session.getStatus().name());
        response.setMode(session.getMode().name());
        response.setMeetingLink(session.getMeetingLink());
        response.setIsTeacher(session.getOrganizer().getId().equals(currentUserId));
        
        response.setCreditCost(session.getCreditsPerParticipant() != null ? session.getCreditsPerParticipant().intValue() : 1);
        
        response.setTeacherProfilePic(session.getOrganizer().getProfilePicture());
        if (learnerParticipant != null) {
            response.setLearnerProfilePic(learnerParticipant.getUser().getProfilePicture());
        }
        
        return response;
    }

    private SessionResponse mapToResponse(Session session) {
        User currentUser = authenticationService.getCurrentUser();
        return mapToResponse(session, currentUser.getId());
    }

    @Data
    public static class SessionResponse {
        private Long id;
        private String title;
        private String description;
        private String note;
        private Long skillId;
        private String skillTitle;
        private Long teacherId;
        private String teacherName;
        private Long learnerId;
        private String learnerName;
        private LocalDateTime scheduledTime;
        private Integer durationMinutes;
        private String status;
        private String mode;
        private String meetingLink;
        private Integer creditCost;
        private Boolean isTeacher;
        private String teacherProfilePic;
        private String learnerProfilePic;
    }

    @Data
    public static class CreateSessionRequest {
        private Long teacherId;
        private Long skillId;
        private String scheduledTime;
        private Integer durationMinutes;
        private String mode;
        private String note;
        private Integer maxParticipants;
    }
}
