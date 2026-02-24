package com.university.skillswap.controller;

import com.university.skillswap.model.Dispute;
import com.university.skillswap.model.User;
import com.university.skillswap.model.enums.DisputeStatus;
import com.university.skillswap.service.DisputeService;
import com.university.skillswap.service.AuthenticationService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/disputes")
@RequiredArgsConstructor
public class DisputeController {

    private final DisputeService disputeService;
    private final AuthenticationService authenticationService;

    @PostMapping
    public ResponseEntity<Dispute> createDispute(@RequestBody DisputeRequest request) {
        User initiator = authenticationService.getCurrentUser();
        return ResponseEntity.ok(disputeService.createDispute(
                request.getSessionId(),
                initiator.getId(),
                request.getReason()));
    }

    @GetMapping
    @PreAuthorize("hasRole('PLATFORM_OWNER') or hasRole('UNIVERSITY_ADMIN')")
    public ResponseEntity<List<Dispute>> getAllDisputes() {
        return ResponseEntity.ok(disputeService.getAllDisputes());
    }

    @PatchMapping("/{disputeId}/resolve")
    @PreAuthorize("hasRole('PLATFORM_OWNER') or hasRole('UNIVERSITY_ADMIN')")
    public ResponseEntity<Dispute> resolveDispute(
            @PathVariable Long disputeId,
            @RequestBody ResolveDisputeRequest request) {
        return ResponseEntity.ok(disputeService.resolveDispute(
                disputeId,
                request.getStatus(),
                request.getAdminComments()));
    }

    @Data
    public static class DisputeRequest {
        private Long sessionId;
        private String reason;
    }

    @Data
    public static class ResolveDisputeRequest {
        private DisputeStatus status;
        private String adminComments;
    }
}
