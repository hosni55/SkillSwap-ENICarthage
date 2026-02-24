package com.university.skillswap.controller;

import com.university.skillswap.model.Session;
import com.university.skillswap.model.enums.SessionStatus;
import com.university.skillswap.service.SessionService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/sessions")
@RequiredArgsConstructor
public class SessionController {

    private final SessionService sessionService;
    private final com.university.skillswap.service.AuthenticationService authenticationService;

    @PostMapping
    public ResponseEntity<Session> createSession(@RequestBody CreateSessionRequest request) {
        return ResponseEntity.ok(sessionService.createSession(
                request.getOrganizerId(),
                request.getSkillId(),
                request.getSessionType(),
                request.getStartTime(),
                request.getEndTime(),
                request.getCreditsPerParticipant(),
                request.getTitle(),
                request.getDescription(),
                request.getMode(),
                request.getMaxParticipants()));
    }

    @GetMapping
    public ResponseEntity<List<SessionResponse>> getMySessions() {
        com.university.skillswap.model.User currentUser = authenticationService.getCurrentUser();
        return ResponseEntity.ok(sessionService.getSessionsForUser(currentUser.getId()).stream()
                .map(this::mapToResponse)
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
        com.university.skillswap.model.User currentUser = authenticationService.getCurrentUser();
        sessionService.bookSession(sessionId, currentUser);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{sessionId}/complete")
    public ResponseEntity<Void> completeSession(@PathVariable Long sessionId) {
        sessionService.completeSession(sessionId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/moderation-queue")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('UNIVERSITY_ADMIN')")
    public ResponseEntity<List<SessionResponse>> getModerationQueue() {
        return ResponseEntity.ok(sessionService.getSessionsByStatus(SessionStatus.AWAITING_MODERATION).stream()
                .map(this::mapToResponse)
                .toList());
    }

    @PatchMapping("/{sessionId}/approve")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('UNIVERSITY_ADMIN')")
    public ResponseEntity<SessionResponse> approveSession(@PathVariable Long sessionId) {
        return ResponseEntity.ok(mapToResponse(sessionService.approveSession(sessionId)));
    }

    @PatchMapping("/{sessionId}/reject")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('UNIVERSITY_ADMIN')")
    public ResponseEntity<SessionResponse> rejectSession(@PathVariable Long sessionId, @RequestParam String reason) {
        return ResponseEntity.ok(mapToResponse(sessionService.rejectSession(sessionId, reason)));
    }

    private SessionResponse mapToResponse(Session session) {
        SessionResponse response = new SessionResponse();
        response.setId(session.getId());
        response.setTitle(session.getTitle());
        response.setDescription(session.getDescription());
        response.setNote(session.getDescription()); // Map description to note for frontend compatibility
        response.setSkillId(session.getSkill().getId());
        response.setSkillTitle(session.getSkill().getName());
        response.setTeacherId(session.getOrganizer().getId());
        response.setTeacherName(session.getOrganizer().getFullName());
        response.setScheduledTime(session.getStartTime());
        response.setDurationMinutes(session.getDurationMinutes());
        response.setStatus(session.getStatus().name());
        response.setMode(session.getMode().name());
        response.setMeetingLink(session.getMeetingLink());
        return response;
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
        private LocalDateTime scheduledTime;
        private Integer durationMinutes;
        private String status;
        private String mode;
        private String meetingLink;
    }

    @Data
    public static class CreateSessionRequest {
        private Long organizerId;
        private Long skillId;
        private com.university.skillswap.model.enums.SessionType sessionType;
        private LocalDateTime startTime;
        private LocalDateTime endTime;
        private java.math.BigDecimal creditsPerParticipant;
        private String title;
        private String description;
        private com.university.skillswap.model.enums.PreferredMode mode;
        private Integer maxParticipants;
    }
}
