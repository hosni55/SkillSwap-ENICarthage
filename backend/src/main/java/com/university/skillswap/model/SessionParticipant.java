package com.university.skillswap.model;

import com.university.skillswap.model.enums.ParticipantStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "session_participants")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SessionParticipant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id", nullable = false)
    private Session session;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private com.university.skillswap.model.enums.RoleType role; // ORGANIZER or LEARNER

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private ParticipantStatus status = ParticipantStatus.PENDING;

    private java.math.BigDecimal creditsAmount;

    @Builder.Default
    private Boolean hasCheckedIn = false;

    private LocalDateTime checkedInAt;

    @Builder.Default
    private Boolean hasLeftReview = false;

    @CreationTimestamp
    private LocalDateTime joinedAt;
}
