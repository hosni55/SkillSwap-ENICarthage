package com.university.skillswap.model;

import com.university.skillswap.model.enums.SkillLevel;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "user_skills_learn")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserSkillLearn {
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
    private com.university.skillswap.model.enums.SkillLevel proficiencyGoal;

    @Column(columnDefinition = "TEXT")
    private String motivation;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private com.university.skillswap.model.enums.Urgency urgency = com.university.skillswap.model.enums.Urgency.MEDIUM;

    private java.math.BigDecimal budgetCredits;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private com.university.skillswap.model.enums.PreferredMode preferredMode = com.university.skillswap.model.enums.PreferredMode.BOTH;

    @Builder.Default
    private Boolean isActive = true;

    @CreationTimestamp
    private java.time.LocalDateTime createdAt;
}
