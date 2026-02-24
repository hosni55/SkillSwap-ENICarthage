package com.university.skillswap.repository;

import com.university.skillswap.model.AdminAction;
import com.university.skillswap.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdminActionRepository extends JpaRepository<AdminAction, Long> {
    List<AdminAction> findByAdminOrderByCreatedAtDesc(User admin);

    List<AdminAction> findByTargetUserId(Long targetUserId);
}
