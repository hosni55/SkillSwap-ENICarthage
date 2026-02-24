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
                                .title(title)
                                .description(description)
                                .startTime(startTime)
                                .endTime(endTime)
                                .creditsPerParticipant(java.math.BigDecimal.valueOf(1.0))
                                .mode(mode)
                                .maxParticipants(maxParticipants)
                                .status(SessionStatus.AWAITING_MODERATION) // Default to moderation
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
                if (session.getStatus() != SessionStatus.PUBLISHED) {
                        throw new RuntimeException("Session is not available for booking");
                }

                long currentParticipants = participantRepository.findBySession(session).size();
                if (currentParticipants >= session.getMaxParticipants()) {
                        throw new RuntimeException("Session is full");
                }

                if (participantRepository.findBySessionAndUser(session, learner).isPresent()) {
                        throw new RuntimeException("You are already booked for this session");
                }

                // Block credits
                creditService.subtractCredits(learner, session.getCreditsPerParticipant(),
                                TransactionType.SESSION_PAID, session,
                                "Booking session: " + session.getTitle());

                SessionParticipant participant = SessionParticipant.builder()
                                .session(session)
                                .user(learner)
                                .status(ParticipantStatus.CONFIRMED)
                                .creditsAmount(session.getCreditsPerParticipant())
                                .build();

                participantRepository.save(participant);

                notificationService.sendNotification(session.getOrganizer(), "New Booking",
                                learner.getFullName() + " has booked your session '" + session.getTitle() + "'.",
                                NotificationType.SESSION_REQUEST, session.getId().toString());
        }

        @Transactional
        public void completeSession(Long sessionId) {
                Session session = getSessionById(sessionId);
                if (session.getStatus() != SessionStatus.IN_PROGRESS
                                && session.getStatus() != SessionStatus.PUBLISHED) {
                        // Depending on status flow, might allow PUBLISHED -> COMPLETED for simple cases
                }

                session.setStatus(SessionStatus.COMPLETED);
                session.setCompletedAt(LocalDateTime.now());
                sessionRepository.save(session);

                List<SessionParticipant> participants = participantRepository.findBySession(session);
                java.math.BigDecimal totalEarned = java.math.BigDecimal.ZERO;

                for (SessionParticipant p : participants) {
                        totalEarned = totalEarned.add(p.getCreditsAmount());
                        notificationService.sendNotification(p.getUser(), "Session Completed",
                                        "Your session '" + session.getTitle() + "' has been marked as completed.",
                                        NotificationType.SESSION_COMPLETED, session.getId().toString());
                }

                if (totalEarned.compareTo(java.math.BigDecimal.ZERO) > 0) {
                        creditService.addCredits(session.getOrganizer(), totalEarned,
                                        TransactionType.SESSION_EARNED, session,
                                        "Earnings from session: " + session.getTitle());
                }

                notificationService.sendNotification(session.getOrganizer(), "Session Completed",
                                "You have earned " + totalEarned + " credits for '" + session.getTitle() + "'.",
                                NotificationType.SESSION_COMPLETED, session.getId().toString());
        }

        public List<Session> getSessionsByStatus(SessionStatus status) {
                return sessionRepository.findByStatus(status);
        }

        @Transactional
        public Session updateStatus(Long sessionId, SessionStatus status) {
                Session session = sessionRepository.findById(sessionId)
                                .orElseThrow(() -> new RuntimeException("Session not found"));
                session.setStatus(status);
                if (status == SessionStatus.COMPLETED) {
                        session.setCompletedAt(LocalDateTime.now());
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

                // Combine and remove duplicates
                java.util.Set<Session> allSessions = new java.util.HashSet<>(organized);
                allSessions.addAll(participated);
                return allSessions.stream().toList();
        }

        public Session getSessionById(Long id) {
                return sessionRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Session not found"));
        }
}
