package com.university.skillswap.repository;

import com.university.skillswap.model.Review;
import com.university.skillswap.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByTargetUserOrderByCreatedAtDesc(User targetUser);

    List<Review> findByReviewerOrderByCreatedAtDesc(User reviewer);

    boolean existsBySessionAndReviewer(com.university.skillswap.model.Session session, User reviewer);
}
