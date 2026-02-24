package com.university.skillswap.model;

import com.university.skillswap.model.enums.AccountStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Entity
@Table(name = "users")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class User implements UserDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private String password;

    @Column(length = 1000)
    private String bio;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String profilePicture; // Base64 encoded image

    // Student specific
    private String studentId;
    private String department;
    private String year;

    @Builder.Default
    private java.math.BigDecimal credits = java.math.BigDecimal.valueOf(20.0);

    @Builder.Default
    private java.math.BigDecimal averageRating = java.math.BigDecimal.ZERO;

    @Builder.Default
    private Integer totalSessions = 0;

    @Builder.Default
    private java.math.BigDecimal totalHoursLearned = java.math.BigDecimal.ZERO;

    @Builder.Default
    private java.math.BigDecimal totalHoursTaught = java.math.BigDecimal.ZERO;

    private Integer contestScore;
    private Integer contestRank;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "university_id", nullable = false)
    private University university;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AccountStatus accountStatus;

    private Boolean verifiedByUniversity;

    @Builder.Default
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private Set<UserRole> userRoles = new HashSet<>();

    private String phone;

    @Builder.Default
    private com.university.skillswap.model.enums.PreferredLanguage preferredLanguage = com.university.skillswap.model.enums.PreferredLanguage.EN;

    @Builder.Default
    private Integer totalReviews = 0;

    @Builder.Default
    private Boolean isEmailVerified = false;

    private LocalDateTime lastLogin;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return userRoles.stream()
                .map(userRole -> new SimpleGrantedAuthority("ROLE_" + userRole.getRole().getName().name()))
                .collect(Collectors.toList());
    }

    @Override
    public String getUsername() {
        return email;
    }

    @com.fasterxml.jackson.annotation.JsonProperty("role")
    public String getPrimaryRole() {
        if (userRoles == null || userRoles.isEmpty()) {
            return null;
        }
        return userRoles.iterator().next().getRole().getName().name();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return accountStatus != AccountStatus.BANNED && accountStatus != AccountStatus.SUSPENDED;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return accountStatus == AccountStatus.ACTIVE;
    }
}
