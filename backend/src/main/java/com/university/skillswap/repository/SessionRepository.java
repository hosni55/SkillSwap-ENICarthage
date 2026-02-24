package com.university.skillswap.repository;

import com.university.skillswap.model.Session;
import com.university.skillswap.model.enums.SessionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SessionRepository extends JpaRepository<Session, Long> {
    List<Session> findByOrganizer(com.university.skillswap.model.User organizer);

    List<Session> findBySkill(com.university.skillswap.model.Skill skill);

    List<Session> findByStatus(SessionStatus status);

    List<Session> findBySessionType(com.university.skillswap.model.enums.SessionType sessionType);
}
