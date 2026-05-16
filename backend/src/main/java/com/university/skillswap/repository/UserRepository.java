package com.university.skillswap.repository;

import com.university.skillswap.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    java.util.List<User> findAllByAccountStatus(com.university.skillswap.model.enums.AccountStatus accountStatus);

    long countByAccountStatus(com.university.skillswap.model.enums.AccountStatus accountStatus);

    @org.springframework.data.jpa.repository.Query("SELECT COUNT(u) FROM User u JOIN u.userRoles ur WHERE u.accountStatus = :accountStatus AND ur.role.name = :roleType")
    long countByAccountStatusAndRole(@org.springframework.data.repository.query.Param("accountStatus") com.university.skillswap.model.enums.AccountStatus accountStatus, @org.springframework.data.repository.query.Param("roleType") com.university.skillswap.model.enums.RoleType roleType);

    @org.springframework.data.jpa.repository.Query("SELECT AVG(u.averageRating) FROM User u WHERE u.averageRating > 0")
    Double getAveragePlatformRating();
}
