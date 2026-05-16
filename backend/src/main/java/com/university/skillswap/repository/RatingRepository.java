package com.university.skillswap.repository;

import com.university.skillswap.model.Rating;
import com.university.skillswap.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RatingRepository extends JpaRepository<Rating, Long> {
    List<Rating> findByRated(User rated);
    List<Rating> findBySessionId(Long sessionId);
}
