package com.university.skillswap.controller;

import com.university.skillswap.model.User;
import com.university.skillswap.model.enums.AccountStatus;
import com.university.skillswap.model.enums.ModerationStatus;
import com.university.skillswap.repository.UserRepository;
import com.university.skillswap.repository.UserSkillTeachRepository;
import com.university.skillswap.service.SkillService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('UNIVERSITY_ADMIN', 'PLATFORM_OWNER')")
public class AdminController {

    private final UserRepository userRepository;
    private final UserSkillTeachRepository userSkillTeachRepository;
    private final SkillService skillService;

    @GetMapping("/students/pending")
    public ResponseEntity<List<User>> getPendingStudents() {
        return ResponseEntity.ok(userRepository.findAllByAccountStatus(AccountStatus.PENDING));
    }

    @PostMapping("/students/{id}/approve")
    public ResponseEntity<Void> approveStudent(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setAccountStatus(AccountStatus.ACTIVE);
        user.setVerifiedByUniversity(true);
        userRepository.save(user);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/students/{id}/reject")
    public ResponseEntity<Void> rejectStudent(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        userRepository.delete(user);
        return ResponseEntity.ok().build();
    }

    // Skill Moderation
    @GetMapping("/skills/pending")
    public ResponseEntity<List<PendingSkillDTO>> getPendingSkills() {
        return ResponseEntity.ok(userSkillTeachRepository.findAllByModerationStatus(ModerationStatus.PENDING).stream()
                .map(t -> {
                    PendingSkillDTO dto = new PendingSkillDTO();
                    dto.setId(t.getId());
                    dto.setSkillName(t.getSkill().getName());
                    dto.setCategory(t.getSkill().getCategory());
                    dto.setDescription(t.getDescription());
                    dto.setUserFullName(t.getUser().getFullName());
                    dto.setUserEmail(t.getUser().getEmail());
                    dto.setProficiencyLevel(t.getProficiencyLevel().name());
                    dto.setHourlyRateCredits(t.getHourlyRateCredits());
                    dto.setIcon(t.getSkill().getIcon());
                    return dto;
                }).toList());
    }

    @PostMapping("/skills/{id}/approve")
    public ResponseEntity<Void> approveSkill(@PathVariable Long id) {
        skillService.approveTeachSkill(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/skills/{id}/reject")
    public ResponseEntity<Void> rejectSkill(@PathVariable Long id) {
        skillService.rejectTeachSkill(id);
        return ResponseEntity.ok().build();
    }

    @lombok.Data
    public static class PendingSkillDTO {
        private Long id;
        private String skillName;
        private String category;
        private String description;
        private String userFullName;
        private String userEmail;
        private String proficiencyLevel;
        private java.math.BigDecimal hourlyRateCredits;
        private String icon;
    }
}
