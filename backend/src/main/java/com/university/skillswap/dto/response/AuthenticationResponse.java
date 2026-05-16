package com.university.skillswap.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthenticationResponse {
    private String accessToken;
    private String refreshToken;
    private Long userId;
    private Long universityId;
    private String email;
    private String role;
    private String fullName;
    private java.math.BigDecimal credits;
    private java.math.BigDecimal averageRating;
    private Integer totalSessions;
    private String universityName;
    private String universityShortName;
    private String department;
    private String year;
    private String profilePicture;
}
