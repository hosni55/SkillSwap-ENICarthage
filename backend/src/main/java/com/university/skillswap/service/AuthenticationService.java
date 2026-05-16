package com.university.skillswap.service;

import com.university.skillswap.config.JwtService;
import com.university.skillswap.dto.request.AuthenticationRequest;
import com.university.skillswap.dto.request.RegisterRequest;
import com.university.skillswap.dto.response.AuthenticationResponse;
import com.university.skillswap.model.User;
import com.university.skillswap.model.Role;
import com.university.skillswap.model.UserRole;
import com.university.skillswap.model.UserRoleId;
import com.university.skillswap.model.University;
import com.university.skillswap.model.enums.AccountStatus;
import com.university.skillswap.model.enums.RoleType;
import com.university.skillswap.repository.UserRepository;
import com.university.skillswap.repository.RoleRepository;
import com.university.skillswap.repository.UniversityRepository;
import com.university.skillswap.repository.UserRoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.HashSet;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

        private final UserRepository userRepository;
        private final RoleRepository roleRepository;
        private final UniversityRepository universityRepository;
        private final UserRoleRepository userRoleRepository;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;
        private final AuthenticationManager authenticationManager;

        @Transactional
        public AuthenticationResponse register(RegisterRequest request) {
                if (request == null) {
                        throw new RuntimeException("Request cannot be null");
                }

                if (userRepository.existsByEmail(request.getEmail())) {
                        throw new RuntimeException("Email already exists");
                }

                Long universityId = request.getUniversityId();
                University university;
                if (universityId == null) {
                        university = universityRepository.findByShortName("ENICarthage")
                                        .orElseThrow(() -> new RuntimeException("Default university not found"));
                } else {
                        university = universityRepository.findById(universityId)
                                        .orElseThrow(() -> new RuntimeException("University not found"));
                }

                // Validate school domain
                String emailDomain = university.getEmailDomain();
                if (!request.getEmail().toLowerCase().endsWith("@" + emailDomain.toLowerCase())) {
                        throw new RuntimeException("L'email doit appartenir au domaine de l'école : "
                                        + emailDomain);
                }

                User user = User.builder()
                                .fullName(request.getFirstName() + " " + request.getLastName())
                                .email(request.getEmail())
                                .password(passwordEncoder.encode(request.getPassword()))
                                .studentId(request.getStudentId())
                                .department(request.getDepartment())
                                .year(request.getYear())
                                .university(university)
                                .accountStatus(AccountStatus.PENDING)
                                .credits(java.math.BigDecimal.valueOf(20.0))
                                .userRoles(new HashSet<>())
                                .build();

                user.setVerifiedByUniversity(false);
                user.setAccountStatus(AccountStatus.PENDING);

                User savedUser = userRepository.save(user);

                Role role = roleRepository.findByName(RoleType.STUDENT)
                                .orElseThrow(() -> new RuntimeException(
                                                "Mandatory role 'STUDENT' not found in database. Please ensure roles are seeded."));

                UserRole userRole = UserRole.builder()
                                .id(new UserRoleId(savedUser.getId(), role.getId()))
                                .user(savedUser)
                                .role(role)
                                .university(university)
                                .build();

                userRoleRepository.save(userRole);

                // Reload user to get roles for token generation
                User finalUser = userRepository.findById(savedUser.getId())
                                .orElseThrow(() -> new RuntimeException("User not found after saving"));

                String jwtToken = jwtService.generateToken(finalUser);
                String refreshToken = jwtService.generateRefreshToken(finalUser);

                return AuthenticationResponse.builder()
                                .accessToken(jwtToken)
                                .refreshToken(refreshToken)
                                .userId(finalUser.getId())
                                .universityId(finalUser.getUniversity() != null ? finalUser.getUniversity().getId()
                                                : null)
                                .email(finalUser.getEmail())
                                .role(role.getName().name())
                                .fullName(finalUser.getFullName())
                                .credits(finalUser.getCredits())
                                .averageRating(finalUser.getAverageRating())
                                .totalSessions(finalUser.getTotalSessions())
                                .department(finalUser.getDepartment())
                                .year(finalUser.getYear())
                                .profilePicture(finalUser.getProfilePicture())
                                .build();
        }

        public AuthenticationResponse authenticate(AuthenticationRequest request) {
                if (request == null) {
                        throw new RuntimeException("Request cannot be null");
                }

                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

                User user = userRepository.findByEmail(request.getEmail())
                                .orElseThrow(() -> new RuntimeException("User not found"));

                if (user.getAccountStatus() == AccountStatus.PENDING) {
                        throw new RuntimeException("Votre compte est en attente de validation par l'administration.");
                }

                if (user.getAccountStatus() == AccountStatus.SUSPENDED) {
                        throw new RuntimeException("Votre compte a été suspendu. Veuillez contacter le support.");
                }

                Role role = user.getUserRoles().stream()
                                .findFirst()
                                .map(UserRole::getRole)
                                .orElseThrow(() -> new RuntimeException("User has no roles"));

                String jwtToken = jwtService.generateToken(user);
                String refreshToken = jwtService.generateRefreshToken(user);

                return AuthenticationResponse.builder()
                                .accessToken(jwtToken)
                                .refreshToken(refreshToken)
                                .userId(user.getId())
                                .universityId(user.getUniversity() != null ? user.getUniversity().getId() : null)
                                .universityName(user.getUniversity() != null ? user.getUniversity().getName() : null)
                                .universityShortName(user.getUniversity() != null ? user.getUniversity().getShortName() : null)
                                .email(user.getEmail())
                                .role(role.getName().name())
                                .fullName(user.getFullName())
                                .credits(user.getCredits())
                                .averageRating(user.getAverageRating())
                                .totalSessions(user.getTotalSessions())
                                .department(user.getDepartment())
                                .year(user.getYear())
                                .profilePicture(user.getProfilePicture())
                                .build();
        }

        public User getCurrentUser() {
                String email = org.springframework.security.core.context.SecurityContextHolder.getContext()
                                .getAuthentication().getName();
                return userRepository.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("Authenticated user not found"));
        }
}
