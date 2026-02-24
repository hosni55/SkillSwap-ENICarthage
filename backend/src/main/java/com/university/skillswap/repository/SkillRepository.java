package com.university.skillswap.repository;

import com.university.skillswap.model.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface SkillRepository extends JpaRepository<Skill, Long> {
    Optional<Skill> findBySlug(String slug);

    Optional<Skill> findByName(String name);

    java.util.List<Skill> findByNameContainingIgnoreCaseAndCategoryContainingIgnoreCase(String name, String category);

    java.util.List<Skill> findByNameContainingIgnoreCase(String name);

    java.util.List<Skill> findByCategoryContainingIgnoreCase(String category);

    @org.springframework.data.jpa.repository.Query("SELECT DISTINCT s.category FROM Skill s")
    java.util.List<String> findDistinctCategories();
}
