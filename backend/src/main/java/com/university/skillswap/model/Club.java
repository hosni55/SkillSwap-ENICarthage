package com.university.skillswap.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "clubs")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Club {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String icon;
    private String descriptionKey; // i18n key like 'club1', 'club2'

    @ManyToOne
    @JoinColumn(name = "university_id")
    private University university;
}
