package com.university.skillswap.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class DatabaseMigrationConfig implements CommandLineRunner {

    private final JdbcTemplate jdbcTemplate;

    @Override
    public void run(String... args) {
        try {
            log.info("Checking database schema and applying automated migrations...");

            // Fix for profile_picture column size
            jdbcTemplate.execute("ALTER TABLE users MODIFY COLUMN profile_picture LONGTEXT");

            log.info("Database migration completed successfully.");
        } catch (Exception e) {
            log.warn(
                    "Auto-migration notice: Column might already be up to date or manual fix needed if your DB user lacks permissions. Details: {}",
                    e.getMessage());
        }
    }
}
