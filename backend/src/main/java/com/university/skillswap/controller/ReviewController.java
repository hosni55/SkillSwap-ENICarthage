package com.university.skillswap.controller;

import com.university.skillswap.model.Review;
import com.university.skillswap.model.Session;
import com.university.skillswap.model.User;
import com.university.skillswap.service.ReviewService;
import com.university.skillswap.service.SessionService;
import com.university.skillswap.service.SessionService;
import com.university.skillswap.service.AuthenticationService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;
    private final SessionService sessionService;
    private final AuthenticationService authenticationService;
    private final com.university.skillswap.repository.UserRepository userRepository;

    @PostMapping
    public ResponseEntity<Review> addReview(@RequestBody ReviewRequest request) {
        User reviewer = authenticationService.getCurrentUser();
        Session session = sessionService.getSessionById(request.getSessionId());

        // Target is the organizer if reviewer is participant, or vice versa
        // For now, assume reviewer is participant and target is organizer
        User targetUser = session.getOrganizer();

        return ResponseEntity.ok(reviewService.addReview(
                reviewer,
                targetUser,
                session,
                request.getRating(),
                request.getComment()));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Review>> getUserReviews(@PathVariable Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(reviewService.getUserReviews(user));
    }

    @Data
    public static class ReviewRequest {
        private Long sessionId;
        private Integer rating;
        private String comment;
    }
}
