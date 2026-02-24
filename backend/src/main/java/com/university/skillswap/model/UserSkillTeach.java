package com.university.skillswap.model;

import com.university.skillswap.model.enums.SkillLevel;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_skills_teach")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserSkillTeach {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "skill_id", nullable = false)
    private Skill skill;

    @Enumerated(EnumType.STRING)
    private SkillLevel proficiencyLevel;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    @Builder.Default
    private java.math.BigDecimal hourlyRateCredits = java.math.BigDecimal.valueOf(1.0);

    @Builder.Default
    private Boolean isActive = false;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private com.university.skillswap.model.enums.ModerationStatus moderationStatus = com.university.skillswap.model.enums.ModerationStatus.PENDING;

    @Column(columnDefinition = "JSON")
    private String availability; // {"monday": ["14:00-16:00"], ...}

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private com.university.skillswap.model.enums.PreferredMode preferredMode = com.university.skillswap.model.enums.PreferredMode.BOTH;

    @Builder.Default
    private Integer maxStudentsPerSession = 1;

    @Builder.Default
    private Integer totalSessionsTaught = 0;

    @Builder.Default
    private java.math.BigDecimal averageRating = java.math.BigDecimal.ZERO;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
