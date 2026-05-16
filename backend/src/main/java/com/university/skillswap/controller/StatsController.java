package com.university.skillswap.controller;

import com.university.skillswap.repository.SkillRepository;
import com.university.skillswap.repository.UserRepository;
import com.university.skillswap.model.enums.AccountStatus;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/stats")
@RequiredArgsConstructor
public class StatsController {

    private final UserRepository userRepository;
    private final SkillRepository skillRepository;
    private final com.university.skillswap.repository.DepartmentRepository departmentRepository;
    private final com.university.skillswap.repository.ClubRepository clubRepository;

    @GetMapping("/public")
    public ResponseEntity<PublicStats> getPublicStats() {
        PublicStats stats = new PublicStats();
        stats.setActiveStudents(userRepository.countByAccountStatusAndRole(AccountStatus.ACTIVE, com.university.skillswap.model.enums.RoleType.STUDENT));
        stats.setTotalSkills(skillRepository.count());
        Double avg = userRepository.getAveragePlatformRating();
        stats.setAverageRating(avg != null ? avg : 4.5);
        stats.setTotalDepartments(departmentRepository.count());
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/departments")
    public ResponseEntity<java.util.List<com.university.skillswap.model.Department>> getDepartments(
            @RequestParam(required = false) Long universityId) {
        if (universityId != null) {
            return ResponseEntity.ok(departmentRepository.findByUniversityId(universityId));
        }
        return ResponseEntity.ok(departmentRepository.findAll());
    }

    @GetMapping("/clubs")
    public ResponseEntity<java.util.List<com.university.skillswap.model.Club>> getClubs(
            @RequestParam(required = false) Long universityId) {
        if (universityId != null) {
            return ResponseEntity.ok(clubRepository.findByUniversityId(universityId));
        }
        return ResponseEntity.ok(clubRepository.findAll());
    }

    @GetMapping("/admin")
    public ResponseEntity<AdminStats> getAdminStats() {
        AdminStats stats = new AdminStats();
        // These should ideally be filtered by universityId in a real multi-tenant app
        stats.setTotalStudents(userRepository.countByAccountStatusAndRole(AccountStatus.ACTIVE, com.university.skillswap.model.enums.RoleType.STUDENT));
        stats.setPendingApprovals(userRepository.countByAccountStatusAndRole(AccountStatus.PENDING, com.university.skillswap.model.enums.RoleType.STUDENT));
        stats.setActiveSessions(12L); // Mock for now until SessionRepository count is added
        return ResponseEntity.ok(stats);
    }

    @Data
    public static class PublicStats {
        private long activeStudents;
        private long totalSkills;
        private long totalDepartments;
        private double averageRating;
    }

    @Data
    public static class AdminStats {
        private long totalStudents;
        private long pendingApprovals;
        private long pendingModerations;
        private long activeSessions;
    }
}
