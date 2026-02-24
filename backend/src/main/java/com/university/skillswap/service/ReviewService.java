package com.university.skillswap.service;

import com.university.skillswap.model.Review;
import com.university.skillswap.model.Session;
import com.university.skillswap.model.User;
import com.university.skillswap.repository.ReviewRepository;
import com.university.skillswap.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;

    @Transactional
    public Review addReview(User reviewer, User targetUser, Session session, Integer rating, String comment) {
        if (reviewRepository.existsBySessionAndReviewer(session, reviewer)) {
            throw new RuntimeException("You have already reviewed this session");
        }

        Review review = Review.builder()
                .reviewer(reviewer)
                .targetUser(targetUser)
                .session(session)
                .rating(rating)
                .comment(comment)
                .build();

        Review savedReview = reviewRepository.save(review);
        updateUserRating(targetUser);

        return savedReview;
    }

    private void updateUserRating(User user) {
        List<Review> reviews = reviewRepository.findByTargetUserOrderByCreatedAtDesc(user);
        if (reviews.isEmpty()) {
            user.setAverageRating(BigDecimal.ZERO);
            user.setTotalReviews(0);
        } else {
            BigDecimal sum = reviews.stream()
                    .map(r -> BigDecimal.valueOf(r.getRating()))
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            BigDecimal average = sum.divide(BigDecimal.valueOf(reviews.size()), 2, RoundingMode.HALF_UP);
            user.setAverageRating(average);
            user.setTotalReviews(reviews.size());
        }
        userRepository.save(user);
    }

    public List<Review> getUserReviews(User user) {
        return reviewRepository.findByTargetUserOrderByCreatedAtDesc(user);
    }
}
