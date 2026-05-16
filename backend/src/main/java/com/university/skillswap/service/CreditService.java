package com.university.skillswap.service;

import com.university.skillswap.model.CreditTransaction;
import com.university.skillswap.model.Session;
import com.university.skillswap.model.User;
import com.university.skillswap.model.enums.TransactionType;
import com.university.skillswap.repository.CreditTransactionRepository;
import com.university.skillswap.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CreditService {

    private final CreditTransactionRepository transactionRepository;
    private final UserRepository userRepository;

    @Transactional
    public void addCredits(User user, BigDecimal amount, TransactionType type, Session session, String description) {
        BigDecimal balanceBefore = (user.getCredits() == null || user.getCredits().compareTo(BigDecimal.ZERO) <= 0) 
            ? BigDecimal.valueOf(20.0) 
            : user.getCredits();
        BigDecimal balanceAfter = balanceBefore.add(amount);

        user.setCredits(balanceAfter);
        userRepository.save(user);

        CreditTransaction transaction = CreditTransaction.builder()
                .user(user)
                .amount(amount)
                .type(type)
                .session(session)
                .description(description)
                .balanceBefore(balanceBefore)
                .balanceAfter(balanceAfter)
                .build();

        transactionRepository.save(transaction);
    }

    @Transactional
    public void subtractCredits(User user, BigDecimal amount, TransactionType type, Session session,
            String description) {
        BigDecimal balanceBefore = (user.getCredits() == null || user.getCredits().compareTo(BigDecimal.ZERO) <= 0) 
            ? BigDecimal.valueOf(20.0) 
            : user.getCredits();
        if (balanceBefore.compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient credits");
        }
        BigDecimal balanceAfter = balanceBefore.subtract(amount);

        user.setCredits(balanceAfter);
        userRepository.save(user);

        CreditTransaction transaction = CreditTransaction.builder()
                .user(user)
                .amount(amount.negate())
                .type(type)
                .session(session)
                .description(description)
                .balanceBefore(balanceBefore)
                .balanceAfter(balanceAfter)
                .build();

        transactionRepository.save(transaction);
    }

    public List<CreditTransaction> getTransactionHistory(User user) {
        return transactionRepository.findByUserOrderByCreatedAtDesc(user);
    }
}
