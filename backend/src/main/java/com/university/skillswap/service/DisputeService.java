package com.university.skillswap.service;

import com.university.skillswap.model.Dispute;
import com.university.skillswap.model.Session;
import com.university.skillswap.model.User;
import com.university.skillswap.model.enums.DisputeStatus;
import com.university.skillswap.repository.DisputeRepository;
import com.university.skillswap.repository.SessionRepository;
import com.university.skillswap.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DisputeService {
    private final DisputeRepository disputeRepository;
    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;

    @Transactional
    public Dispute createDispute(Long sessionId, Long initiatorId, String reason) {
        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));
        User initiator = userRepository.findById(initiatorId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Dispute dispute = Dispute.builder()
                .session(session)
                .initiator(initiator)
                .reason(reason)
                .status(DisputeStatus.PENDING)
                .build();

        return disputeRepository.save(dispute);
    }

    public List<Dispute> getAllDisputes() {
        return disputeRepository.findAll();
    }

    public Dispute resolveDispute(Long disputeId, DisputeStatus status, String adminComments) {
        Dispute dispute = disputeRepository.findById(disputeId)
                .orElseThrow(() -> new RuntimeException("Dispute not found"));
        dispute.setStatus(status);
        dispute.setAdminComments(adminComments);
        return disputeRepository.save(dispute);
    }
}
