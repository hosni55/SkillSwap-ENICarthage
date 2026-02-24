package com.university.skillswap.service;

import com.university.skillswap.model.Skill;
import com.university.skillswap.model.User;
import com.university.skillswap.model.UserSkillLearn;
import com.university.skillswap.model.UserSkillTeach;
import com.university.skillswap.model.enums.SkillLevel;
import com.university.skillswap.repository.SkillRepository;
import com.university.skillswap.repository.UserRepository;
import com.university.skillswap.repository.UserSkillLearnRepository;
import com.university.skillswap.repository.UserSkillTeachRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SkillService {

    private final SkillRepository skillRepository;
    private final UserSkillTeachRepository userSkillTeachRepository;
    private final UserSkillLearnRepository userSkillLearnRepository;
    private final UserRepository userRepository;

    public List<Skill> getAllSkills() {
        return skillRepository.findAll();
    }

    public Skill addSkill(Skill skill) {
        return skillRepository.save(skill);
    }

    @Transactional
    public UserSkillTeach addTeachSkill(Long userId, Long skillId, String skillName, String category,
            SkillLevel proficiencyLevel, java.math.BigDecimal hourlyRateCredits, String description) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Skill skill;
        if (skillId != null) {
            skill = skillRepository.findById(skillId)
                    .orElseThrow(() -> new RuntimeException("Skill not found"));
        } else if (skillName != null && !skillName.isEmpty()) {
            skill = skillRepository.findByName(skillName)
                    .orElseGet(() -> {
                        Skill newSkill = Skill.builder()
                                .name(skillName)
                                .category(category != null ? category : "Miscellaneous")
                                .isActive(true)
                                .build();
                        return skillRepository.save(newSkill);
                    });
        } else {
            throw new RuntimeException("Skill ID or Name must be provided");
        }

        UserSkillTeach teachSkill = UserSkillTeach.builder()
                .user(user)
                .skill(skill)
                .proficiencyLevel(proficiencyLevel)
                .hourlyRateCredits(hourlyRateCredits)
                .description(description)
                .moderationStatus(com.university.skillswap.model.enums.ModerationStatus.PENDING)
                .isActive(false)
                .build();
        return userSkillTeachRepository.save(teachSkill);
    }

    @Transactional
    public UserSkillLearn addLearnSkill(Long userId, Long skillId, SkillLevel proficiencyGoal) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Skill skill = skillRepository.findById(skillId)
                .orElseThrow(() -> new RuntimeException("Skill not found"));

        UserSkillLearn learnSkill = UserSkillLearn.builder()
                .user(user)
                .skill(skill)
                .proficiencyGoal(proficiencyGoal)
                .build();
        return userSkillLearnRepository.save(learnSkill);
    }

    public List<UserSkillTeach> getUserTeachSkills(Long userId) {
        return userSkillTeachRepository.findByUserId(userId);
    }

    public List<UserSkillLearn> getUserLearnSkills(Long userId) {
        return userSkillLearnRepository.findByUserId(userId);
    }

    public List<Skill> searchSkills(String query, String category) {
        if (query != null && !query.isEmpty() && category != null && !category.isEmpty()) {
            return skillRepository.findByNameContainingIgnoreCaseAndCategoryContainingIgnoreCase(query, category);
        } else if (query != null && !query.isEmpty()) {
            return skillRepository.findByNameContainingIgnoreCase(query);
        } else if (category != null && !category.isEmpty()) {
            return skillRepository.findByCategoryContainingIgnoreCase(category);
        } else {
            return skillRepository.findAll();
        }
    }

    public List<String> getCategories() {
        return skillRepository.findDistinctCategories();
    }

    public long getTutorCount(Long skillId) {
        return userSkillTeachRepository.findBySkillId(skillId).stream()
                .filter(t -> t.getModerationStatus() == com.university.skillswap.model.enums.ModerationStatus.APPROVED)
                .toList().size();
    }

    public List<UserSkillTeach> getTutorsBySkill(Long skillId) {
        return userSkillTeachRepository.findBySkillId(skillId).stream()
                .filter(t -> t.getModerationStatus() == com.university.skillswap.model.enums.ModerationStatus.APPROVED)
                .toList();
    }

    public List<UserSkillTeach> getAllApprovedTeachSkills() {
        return userSkillTeachRepository
                .findAllByModerationStatus(com.university.skillswap.model.enums.ModerationStatus.APPROVED);
    }

    @Transactional
    public void approveTeachSkill(Long id) {
        if (id == null)
            throw new IllegalArgumentException("ID cannot be null");
        UserSkillTeach teach = userSkillTeachRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Skill request not found"));
        teach.setModerationStatus(com.university.skillswap.model.enums.ModerationStatus.APPROVED);
        teach.setIsActive(true);
        userSkillTeachRepository.save(teach);
    }

    @Transactional
    public void rejectTeachSkill(Long id) {
        if (id == null)
            throw new IllegalArgumentException("ID cannot be null");
        userSkillTeachRepository.deleteById(id);
    }

    @Transactional
    public void deleteTeachSkill(Long id, Long userId) {
        UserSkillTeach teach = userSkillTeachRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Teach skill not found"));
        if (!teach.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized to delete this skill");
        }
        userSkillTeachRepository.delete(teach);
    }

    @Transactional
    public void deleteLearnSkill(Long id, Long userId) {
        UserSkillLearn learn = userSkillLearnRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Learn skill not found"));
        if (!learn.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized to delete this skill");
        }
        userSkillLearnRepository.delete(learn);
    }

    public List<UserSkillTeach> getRecommendedSkills() {
        return userSkillTeachRepository.findTopRecommended(org.springframework.data.domain.PageRequest.of(0, 3));
    }
}
