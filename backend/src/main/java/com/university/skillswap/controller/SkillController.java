package com.university.skillswap.controller;

import com.university.skillswap.model.*;
import com.university.skillswap.model.enums.*;
import com.university.skillswap.service.SkillService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/skills")
@RequiredArgsConstructor
public class SkillController {

    private final SkillService skillService;

    @GetMapping("/search")
    public ResponseEntity<List<SkillResponse>> searchSkills(@RequestParam(required = false) String query,
            @RequestParam(required = false) String category) {
        return ResponseEntity.ok(skillService.searchSkills(query, category).stream()
                .map(this::mapToResponse)
                .toList());
    }

    @GetMapping("/categories")
    public ResponseEntity<List<String>> getCategories() {
        return ResponseEntity.ok(skillService.getCategories());
    }

    @GetMapping("/user/{userId}/teach")
    public ResponseEntity<List<UserSkillResponse>> getUserTeachSkills(@PathVariable Long userId) {
        return ResponseEntity.ok(skillService.getUserTeachSkills(userId).stream()
                .map(this::mapToUserSkillResponse)
                .toList());
    }

    @GetMapping("/user/{userId}/learn")
    public ResponseEntity<List<UserSkillLearnResponse>> getUserLearnSkills(@PathVariable Long userId) {
        return ResponseEntity.ok(skillService.getUserLearnSkills(userId).stream()
                .map(this::mapToUserSkillLearnResponse)
                .toList());
    }

    @GetMapping("/{skillId}/tutors")
    public ResponseEntity<List<TutorResponse>> getTutorsBySkill(@PathVariable Long skillId) {
        return ResponseEntity.ok(skillService.getTutorsBySkill(skillId).stream()
                .map(this::mapToTutorResponse)
                .toList());
    }

    @GetMapping
    public ResponseEntity<List<SkillResponse>> getAllSkills() {
        return ResponseEntity.ok(skillService.getAllSkills().stream()
                .map(this::mapToResponse)
                .toList());
    }

    @GetMapping("/all-teach")
    public ResponseEntity<List<UserSkillResponse>> getAllApprovedTeachSkills() {
        return ResponseEntity.ok(skillService.getAllApprovedTeachSkills().stream()
                .map(this::mapToUserSkillResponse)
                .toList());
    }

    @GetMapping("/recommended")
    public ResponseEntity<List<UserSkillResponse>> getRecommendedSkills() {
        return ResponseEntity.ok(skillService.getRecommendedSkills().stream()
                .map(this::mapToUserSkillResponse)
                .toList());
    }

    @PostMapping
    @PreAuthorize("hasRole('PLATFORM_OWNER')")
    public ResponseEntity<SkillResponse> addSkill(@RequestBody Skill skill) {
        return ResponseEntity.ok(mapToResponse(skillService.addSkill(skill)));
    }

    @PostMapping("/teach")
    public ResponseEntity<UserSkillResponse> addTeachSkill(@RequestBody TeachSkillRequest request) {
        return ResponseEntity.ok(mapToUserSkillResponse(skillService.addTeachSkill(
                request.getUserId(),
                request.getSkillId(),
                request.getSkillName(),
                request.getCategory(),
                request.getProficiencyLevel(),
                request.getHourlyRateCredits(),
                request.getDescription())));
    }

    @PostMapping("/learn")
    public ResponseEntity<UserSkillLearnResponse> addLearnSkill(@RequestBody LearnSkillRequest request) {
        return ResponseEntity.ok(mapToUserSkillLearnResponse(skillService.addLearnSkill(
                request.getUserId(),
                request.getSkillId(),
                request.getProficiencyGoal())));
    }

    @DeleteMapping("/teach/{id}")
    public ResponseEntity<Void> deleteTeachSkill(@PathVariable Long id, @RequestParam Long userId) {
        skillService.deleteTeachSkill(id, userId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/learn/{id}")
    public ResponseEntity<Void> deleteLearnSkill(@PathVariable Long id, @RequestParam Long userId) {
        skillService.deleteLearnSkill(id, userId);
        return ResponseEntity.noContent().build();
    }

    private SkillResponse mapToResponse(Skill skill) {
        SkillResponse response = new SkillResponse();
        response.setId(skill.getId());
        response.setName(skill.getName());
        response.setCategory(skill.getCategory());
        response.setDescription(skill.getDescription());
        response.setIcon(skill.getIcon());
        response.setUserCount(skillService.getTutorCount(skill.getId()));
        return response;
    }

    private UserSkillResponse mapToUserSkillResponse(UserSkillTeach teach) {
        UserSkillResponse response = new UserSkillResponse();
        response.setId(teach.getId());
        response.setSkillId(teach.getSkill().getId());
        response.setSkillName(teach.getSkill().getName());
        response.setCategory(teach.getSkill().getCategory());
        response.setProficiencyLevel(teach.getProficiencyLevel());
        response.setDescription(teach.getDescription());
        response.setHourlyRateCredits(teach.getHourlyRateCredits());
        response.setIsActive(teach.getIsActive());
        response.setModerationStatus(teach.getModerationStatus());
        response.setAverageRating(teach.getAverageRating());
        response.setUserId(teach.getUser().getId());
        response.setUserName(teach.getUser().getFullName());
        response.setUserProfilePicture(teach.getUser().getProfilePicture());
        response.setUserCount(skillService.getTutorCount(teach.getSkill().getId()));
        return response;
    }

    private UserSkillLearnResponse mapToUserSkillLearnResponse(UserSkillLearn learn) {
        UserSkillLearnResponse response = new UserSkillLearnResponse();
        response.setId(learn.getId());
        response.setSkillId(learn.getSkill().getId());
        response.setSkillName(learn.getSkill().getName());
        response.setCategory(learn.getSkill().getCategory());
        response.setProficiencyGoal(learn.getProficiencyGoal());
        return response;
    }

    @Data
    public static class SkillResponse {
        private Long id;
        private String name;
        private String category;
        private String description;
        private String icon;
        private Long userCount;
    }

    @Data
    public static class UserSkillResponse {
        private Long id;
        private Long skillId;
        private String skillName;
        private String category;
        private SkillLevel proficiencyLevel;
        private String description;
        private BigDecimal hourlyRateCredits;
        private Boolean isActive;
        private ModerationStatus moderationStatus;
        private BigDecimal averageRating;
        private Long userId;
        private String userName;
        private String userProfilePicture;
        private Long userCount;
    }

    @Data
    public static class UserSkillLearnResponse {
        private Long id;
        private Long skillId;
        private String skillName;
        private String category;
        private SkillLevel proficiencyGoal;
    }

    private TutorResponse mapToTutorResponse(UserSkillTeach teach) {
        TutorResponse response = new TutorResponse();
        response.setUserId(teach.getUser().getId());
        response.setFullName(teach.getUser().getFullName());
        response.setProfilePicture(teach.getUser().getProfilePicture());
        response.setProficiencyLevel(teach.getProficiencyLevel());
        response.setHourlyRateCredits(teach.getHourlyRateCredits());
        response.setAverageRating(teach.getAverageRating());
        response.setDescription(teach.getDescription());
        return response;
    }

    @Data
    public static class TutorResponse {
        private Long userId;
        private String fullName;
        private String profilePicture;
        private SkillLevel proficiencyLevel;
        private BigDecimal hourlyRateCredits;
        private BigDecimal averageRating;
        private String description;
    }

    @Data
    public static class TeachSkillRequest {
        private Long userId;
        private Long skillId;
        private String skillName;
        private String category;
        private SkillLevel proficiencyLevel;
        private BigDecimal hourlyRateCredits;
        private String description;
    }

    @Data
    public static class LearnSkillRequest {
        private Long userId;
        private Long skillId;
        private SkillLevel proficiencyGoal;
    }
}
