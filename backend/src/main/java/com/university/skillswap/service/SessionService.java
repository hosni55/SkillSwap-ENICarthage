package com.university.skillswap.service;

import com.university.skillswap.model.Session;
import com.university.skillswap.model.SessionParticipant;
import com.university.skillswap.model.Skill;
import com.university.skillswap.model.User;
import com.university.skillswap.model.enums.NotificationType;
import com.university.skillswap.model.enums.ParticipantStatus;
import com.university.skillswap.model.enums.SessionStatus;
import com.university.skillswap.model.enums.TransactionType;
import com.university.skillswap.repository.SessionParticipantRepository;
import com.university.skillswap.repository.SessionRepository;
import com.university.skillswap.repository.SkillRepository;
import com.university.skillswap.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SessionService {

        private final SessionRepository sessionRepository;
        private final UserRepository userRepository;
        private final SkillRepository skillRepository;
        private final SessionParticipantRepository participantRepository;
        private final CreditService creditService;
        private final NotificationService notificationService;

        @Transactional
        public Session createSession(Long organizerId, Long skillId,
                        com.university.skillswap.model.enums.SessionType type,
                        LocalDateTime startTime, LocalDateTime endTime, java.math.BigDecimal credits,
                        String title, String description, com.university.skillswap.model.enums.PreferredMode mode,
                        Integer maxParticipants) {
                User organizer = userRepository.findById(organizerId)
                                .orElseThrow(() -> new RuntimeException("Organizer not found"));
                Skill skill = skillRepository.findById(skillId)
                                .orElseThrow(() -> new RuntimeException("Skill not found"));

                Session session = Session.builder()
                                .organizer(organizer)
                                .skill(skill)
                                .sessionType(type)
                                .title(title != null && !title.isEmpty() ? title : "Mentoring: " + skill.getName())
                                .description(description)
                                .startTime(startTime)
                                .endTime(endTime)
                                .durationMinutes((int) java.time.Duration.between(startTime, endTime).toMinutes())
                                .creditsPerParticipant(java.math.BigDecimal.valueOf(1.0))
                                .mode(mode)
                                .maxParticipants(maxParticipants)
                                .status(SessionStatus.AWAITING_MODERATION)
                                .build();

                return sessionRepository.save(session);
        }

        @Transactional
        public Session approveSession(Long sessionId) {
                Session session = getSessionById(sessionId);
                session.setStatus(SessionStatus.PUBLISHED);
                Session saved = sessionRepository.save(session);
                notificationService.sendNotification(saved.getOrganizer(), "Session Approved",
                                "Your session '" + saved.getTitle() + "' has been approved and is now live.",
                                NotificationType.SESSION_ACCEPTED, saved.getId().toString());
                return saved;
        }

        @Transactional
        public Session rejectSession(Long sessionId, String reason) {
                Session session = getSessionById(sessionId);
                session.setStatus(SessionStatus.REJECTED);
                session.setCancellationReason(reason);
                Session saved = sessionRepository.save(session);
                notificationService.sendNotification(saved.getOrganizer(), "Session Rejected",
                                "Your session '" + saved.getTitle() + "' was rejected. Reason: " + reason,
                                NotificationType.SESSION_REJECTED, saved.getId().toString());
                return saved;
        }

        @Transactional
        public void bookSession(Long sessionId, User learner) {
                Session session = getSessionById(sessionId);
                // For direct peer-to-peer booking, we might bypass PUBLISHED check if needed
                // But generally session must be available
                
                long currentParticipants = participantRepository.findBySession(session).size();
                if (currentParticipants >= session.getMaxParticipants()) {
                        throw new RuntimeException("Session is full");
                }

                if (participantRepository.findBySessionAndUser(session, learner).isPresent()) {
                        throw new RuntimeException("You are already booked for this session");
                }

                // Verify credits but don't subtract yet (escrow at acceptance as requested)
                java.math.BigDecimal balance = learner.getCredits() != null ? learner.getCredits() : java.math.BigDecimal.valueOf(20.0);
                if (balance.compareTo(session.getCreditsPerParticipant()) < 0) {
                        throw new RuntimeException("Insufficient credits to request this session.");
                }

                SessionParticipant participant = SessionParticipant.builder()
                                .session(session)
                                .user(learner)
                                .status(ParticipantStatus.CONFIRMED)
                                .role(com.university.skillswap.model.enums.RoleType.LEARNER)
                                .creditsAmount(session.getCreditsPerParticipant())
                                .build();

                participantRepository.save(participant);

                notificationService.sendNotification(session.getOrganizer(), "New Booking",
                                learner.getFullName() + " has booked your session for '" + session.getSkill().getName() + "'.",
                                NotificationType.SESSION_REQUEST, session.getId().toString());
        }

        @Transactional
        public void completeSession(Long sessionId) {
                Session session = getSessionById(sessionId);
                session.setStatus(SessionStatus.COMPLETED);
                session.setCompletedAt(LocalDateTime.now());
                sessionRepository.save(session);

                List<SessionParticipant> participants = participantRepository.findBySession(session);
                
                for (SessionParticipant p : participants) {
                        notificationService.sendNotification(p.getUser(), "Session Completed",
                                        "Your session '" + session.getTitle() + "' has been marked as completed.",
                                        NotificationType.SESSION_COMPLETED, session.getId().toString());
                }

                notificationService.sendNotification(session.getOrganizer(), "Session Completed",
                                "The session '" + session.getTitle() + "' has been successfully completed.",
                                NotificationType.SESSION_COMPLETED, session.getId().toString());
        }

        public List<Session> getSessionsByStatus(SessionStatus status) {
                return sessionRepository.findByStatus(status);
        }

        @Transactional
        public Session updateStatus(Long sessionId, SessionStatus status) {
                Session session = sessionRepository.findById(sessionId)
                                .orElseThrow(() -> new RuntimeException("Session not found"));
                SessionStatus oldStatus = session.getStatus();
                session.setStatus(status);
                
                if (status == SessionStatus.COMPLETED) {
                        session.setCompletedAt(LocalDateTime.now());
                        
                        // Transfer held credits to Mentor
                        creditService.addCredits(session.getOrganizer(), session.getCreditsPerParticipant(),
                            com.university.skillswap.model.enums.TransactionType.SESSION_EARNED, session,
                            "Session reward for: " + session.getTitle());
                }

                List<SessionParticipant> participants = participantRepository.findBySession(session);
                
                for (SessionParticipant p : participants) {
                    if (p.getRole() == com.university.skillswap.model.enums.RoleType.LEARNER) {
                        
                        // Scenario 1: New acceptance -> Hold learner credits (Escrow)
                        if (status == SessionStatus.ACCEPTED && oldStatus != SessionStatus.ACCEPTED) {
                            java.math.BigDecimal balance = p.getUser().getCredits() != null ? p.getUser().getCredits() : java.math.BigDecimal.valueOf(20.0);
                            if (balance.compareTo(session.getCreditsPerParticipant()) >= 0) {
                                creditService.subtractCredits(p.getUser(), session.getCreditsPerParticipant(),
                                    com.university.skillswap.model.enums.TransactionType.SESSION_PAID, session,
                                    "Held for accepted session: " + session.getTitle());
                                p.setStatus(ParticipantStatus.CONFIRMED);
                                participantRepository.save(p);
                            }
                        }

                        // Scenario 2: Cancellation of an already paid session -> Refund learner
                        if (status == SessionStatus.CANCELLED && p.getStatus() == ParticipantStatus.CONFIRMED) {
                            creditService.addCredits(p.getUser(), session.getCreditsPerParticipant(),
                                com.university.skillswap.model.enums.TransactionType.REFUND, session,
                                "Refund for cancelled session: " + session.getTitle());
                            p.setStatus(ParticipantStatus.CANCELLED);
                            participantRepository.save(p);
                        }

                        // Notifications
                        String title = "Session " + status.name();
                        String msg = "Your session for \"" + session.getSkill().getName() + "\" status updated to: " + status.name().toLowerCase();
                        notificationService.sendNotification(p.getUser(), title, msg, 
                            status == SessionStatus.ACCEPTED ? NotificationType.SESSION_ACCEPTED : NotificationType.SESSION_REJECTED, 
                            session.getId().toString());
                    }
                }

                return sessionRepository.save(session);
        }

        public List<Session> getSessionsForUser(Long userId) {
                User user = userRepository.findById(userId)
                                .orElseThrow(() -> new RuntimeException("User not found"));
                List<Session> organized = sessionRepository.findByOrganizer(user);
                List<Session> participated = participantRepository.findByUser(user).stream()
                                .map(SessionParticipant::getSession)
                                .toList();

                java.util.Set<Session> allSessions = new java.util.HashSet<>(organized);
                allSessions.addAll(participated);
                return allSessions.stream().toList();
        }

        @Transactional
        public Session save(Session session) {
                return sessionRepository.save(session);
        }

        public List<Session> getAvailableSessions() {
                return sessionRepository.findByStatus(SessionStatus.PUBLISHED);
        }

        public Session getSessionById(Long id) {
                return sessionRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Session not found"));
        }
}
