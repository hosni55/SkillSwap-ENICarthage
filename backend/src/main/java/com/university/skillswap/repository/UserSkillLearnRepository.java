package com.university.skillswap.repository;

import com.university.skillswap.model.UserSkillLearn;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface UserSkillLearnRepository extends JpaRepository<UserSkillLearn, Long> {
    List<UserSkillLearn> findByUserId(Long userId);

    List<UserSkillLearn> findBySkillId(Long skillId);
}
