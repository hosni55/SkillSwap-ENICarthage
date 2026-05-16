package com.university.skillswap.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.jdbc.core.JdbcTemplate;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/reset")
@RequiredArgsConstructor
public class ResetController {

    private final JdbcTemplate jdbcTemplate;

    @GetMapping("/wipe-bookings")
    public ResponseEntity<String> wipeBookings() {
        try {
            jdbcTemplate.execute("SET FOREIGN_KEY_CHECKS = 0;");
            
            // Fix the role ENUM to include LEARNER and ORGANIZER if not already done
            try {
                jdbcTemplate.execute("ALTER TABLE session_participants MODIFY COLUMN role VARCHAR(50) NOT NULL;");
            } catch (Exception ignored) { /* already correct type */ }

            // Delete all sessions, participants, credit transactions, and notifications
            jdbcTemplate.execute("TRUNCATE TABLE credit_transactions;");
            jdbcTemplate.execute("TRUNCATE TABLE session_participants;");
            jdbcTemplate.execute("TRUNCATE TABLE sessions;");
            jdbcTemplate.execute("TRUNCATE TABLE notifications;");
            
            // Reset all user credits to 20
            jdbcTemplate.execute("UPDATE users SET credits = 20;");
            
            jdbcTemplate.execute("SET FOREIGN_KEY_CHECKS = 1;");
            
            return ResponseEntity.ok("✅ SUCCES : Schéma corrigé, bookings effacés, crédits remis à 20 pour tous !");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Erreur: " + e.getMessage());
        }
    }

    @GetMapping("/fix-schema")
    public ResponseEntity<String> fixSchema() {
        try {
            // Convert role column from ENUM to VARCHAR so LEARNER/ORGANIZER work
            jdbcTemplate.execute("ALTER TABLE session_participants MODIFY COLUMN role VARCHAR(50) NOT NULL;");
            return ResponseEntity.ok("✅ Schéma corrigé ! La colonne 'role' accepte maintenant LEARNER et ORGANIZER.");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Erreur: " + e.getMessage());
        }
    }
}
