package com.university.skillswap.repository;

import com.university.skillswap.model.Session;
import com.university.skillswap.model.SessionParticipant;
import com.university.skillswap.model.User;
import com.university.skillswap.model.enums.ParticipantStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SessionParticipantRepository extends JpaRepository<SessionParticipant, Long> {
    List<SessionParticipant> findBySession(Session session);

    List<SessionParticipant> findByUser(User user);

    Optional<SessionParticipant> findBySessionAndUser(Session session, User user); List<SessionParticipant> findBySessionAndRole(Session session, com.university.skillswap.model.enums.RoleType role);

    List<SessionParticipant> findBySessionAndStatus(Session session, ParticipantStatus status);
}
