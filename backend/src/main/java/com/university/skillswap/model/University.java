package com.university.skillswap.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "universities")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class University {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(nullable = false, unique = true)
    private String shortName; // e.g., "ENICarthage"

    @Column(nullable = false)
    private String emailDomain; // e.g., "enicarthage.rnu.tn"

    private String logo;
    private String color; // Hex color code

    private String address;
    private String city;
    private String country;

    private Integer studentsCount;
    private Integer activeUsersCount;
    private Integer sessionsCount;

    @Column(nullable = false)
    private Boolean autoVerify; // If true, emails with domain are auto-verified

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
