package com.university.skillswap.controller;

import com.university.skillswap.model.Rating;
import com.university.skillswap.model.Session;
import com.university.skillswap.model.User;
import com.university.skillswap.repository.RatingRepository;
import com.university.skillswap.repository.SessionRepository;
import com.university.skillswap.service.AuthenticationService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/ratings")
@RequiredArgsConstructor
public class RatingController {

    private final RatingRepository ratingRepository;
    private final SessionRepository sessionRepository;
    private final AuthenticationService authenticationService;

    @PostMapping
    public ResponseEntity<Rating> rateSession(@RequestBody RateSessionRequest request) {
        User currentUser = authenticationService.getCurrentUser();
        Session session = sessionRepository.findById(request.getSessionId()).orElseThrow();
        
        // Ensure session is completed
        if (session.getStatus() != com.university.skillswap.model.enums.SessionStatus.COMPLETED) {
            throw new RuntimeException("Can only rate completed sessions");
        }

        Rating rating = Rating.builder()
                .session(session)
                .rater(currentUser)
                .rated(session.getOrganizer())
                .score(request.getScore())
                .comment(request.getComment())
                .build();

        return ResponseEntity.ok(ratingRepository.save(rating));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Rating>> getUserRatings(@PathVariable Long userId) {
        // Simple mapping for now
        // For production, create a DTO to avoid recursion
        User user = new User();
        user.setId(userId);
        return ResponseEntity.ok(ratingRepository.findByRated(user));
    }

    @Data
    public static class RateSessionRequest {
        private Long sessionId;
        private Integer score;
        private String comment;
    }
}
