package com.university.skillswap.repository;

import com.university.skillswap.model.UserSkillTeach;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface UserSkillTeachRepository extends JpaRepository<UserSkillTeach, Long> {
    List<UserSkillTeach> findByUserId(Long userId);

    List<UserSkillTeach> findBySkillId(Long skillId);

    List<UserSkillTeach> findAllByModerationStatus(com.university.skillswap.model.enums.ModerationStatus status);

    @org.springframework.data.jpa.repository.Query("SELECT u FROM UserSkillTeach u WHERE u.moderationStatus = 'APPROVED' AND u.averageRating > 0 ORDER BY u.averageRating DESC")
    List<UserSkillTeach> findTopRecommended(org.springframework.data.domain.Pageable pageable);
}
