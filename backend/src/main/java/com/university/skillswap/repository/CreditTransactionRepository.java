package com.university.skillswap.repository;

import com.university.skillswap.model.CreditTransaction;
import com.university.skillswap.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CreditTransactionRepository extends JpaRepository<CreditTransaction, Long> {
    List<CreditTransaction> findByUserOrderByCreatedAtDesc(User user);

    List<CreditTransaction> findBySession(com.university.skillswap.model.Session session);
}
