package com.university.skillswap.config;

import com.university.skillswap.model.Role;
import com.university.skillswap.model.Skill;
import com.university.skillswap.model.University;
import com.university.skillswap.model.User;
import com.university.skillswap.model.UserRole;
import com.university.skillswap.model.UserRoleId;
import com.university.skillswap.model.UserSkillTeach;
import com.university.skillswap.model.enums.AccountStatus;
import com.university.skillswap.model.enums.RoleType;
import com.university.skillswap.repository.RoleRepository;
import com.university.skillswap.repository.SkillRepository;
import com.university.skillswap.repository.UniversityRepository;
import com.university.skillswap.repository.UserRepository;
import com.university.skillswap.repository.UserRoleRepository;
import com.university.skillswap.repository.UserSkillTeachRepository;
import com.university.skillswap.repository.UserSkillLearnRepository;
import com.university.skillswap.repository.SessionRepository;
import com.university.skillswap.repository.DepartmentRepository;
import com.university.skillswap.repository.ClubRepository;
import com.university.skillswap.model.Department;
import com.university.skillswap.model.Club;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Configuration
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UniversityRepository universityRepository;
    private final UserRepository userRepository;
    private final UserRoleRepository userRoleRepository;
    private final SkillRepository skillRepository;
    private final UserSkillTeachRepository userSkillTeachRepository;
    private final UserSkillLearnRepository userSkillLearnRepository;
    private final SessionRepository sessionRepository;
    private final DepartmentRepository departmentRepository;
    private final ClubRepository clubRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @org.springframework.transaction.annotation.Transactional
    public void run(String... args) throws Exception {
        seedRoles();
        seedUniversities();
        seedUsers(); // This calls seedPlatformOwner and seedUniversityAdmin
        universityRepository.findByShortName("ENICarthage").ifPresent(university -> {
            // seedSkills(); // Commented out to remove static mock data
            seedDepartments(university);
            seedClubs(university);
            System.out.println("Mock data seeding completed successfully.");
        });
        // purgeMockData(); // Disabling purge for stability
        initializeUserStats();
    }

    private void purgeMockData() {
        System.out.println("Purging mock data...");
        sessionRepository.deleteAll();
        userSkillTeachRepository.deleteAll();
        userSkillLearnRepository.deleteAll();

        // Delete all users except essential ones
        userRepository.findAll().forEach(user -> {
            boolean isEssential = "admin@skillswap.com".equals(user.getEmail()) ||
                    "admin@enicar.ucar.tn".equals(user.getEmail());
            if (!isEssential) {
                userRoleRepository.deleteByUserId(user.getId());
                userRepository.delete(user);
            }
        });

        skillRepository.deleteAll();
        System.out.println("Data purge complete. Platform is now blank.");
    }

    private void seedSkills() {
        if (skillRepository.count() == 0) {
            List<Skill> skills = Arrays.asList(
                    Skill.builder().name("Python Programming").slug("python-programming").category("Computer Science")
                            .description(
                                    "Learn Python from basics to advanced topics including web development and data science.")
                            .icon("python").build(),
                    Skill.builder().name("Java Development").slug("java-development").category("Computer Science")
                            .description("Deep dive into Enterprise Java, Spring Boot, and microservices architecture.")
                            .icon("java").build(),
                    Skill.builder().name("UI/UX Design").slug("ui-ux-design").category("Design")
                            .description(
                                    "Master Figma and learn the principles of user-centered design and prototyping.")
                            .icon("figma").build(),
                    Skill.builder().name("Speaking French").slug("speaking-french").category("Languages")
                            .description(
                                    "Practice conversational French with native speakers and improve your fluency.")
                            .icon("languages").build(),
                    Skill.builder().name("Digital Marketing").slug("digital-marketing").category("Business")
                            .description("Understand SEO, SEM, and social media strategies to grow online presence.")
                            .icon("trending-up").build());
            skillRepository.saveAll(skills);
            System.out.println("Default skills seeded.");

            // Assign some skills to Admin for testing
            userRepository.findByEmail("admin@skillswap.com").ifPresent(admin -> {
                Skill python = skillRepository.findByName("Python Programming").get();
                Skill javaSkill = skillRepository.findByName("Java Development").get();

                if (userSkillTeachRepository.findByUserId(admin.getId()).isEmpty()) {
                    userSkillTeachRepository.save(UserSkillTeach.builder()
                            .user(admin)
                            .skill(python)
                            .proficiencyLevel(com.university.skillswap.model.enums.SkillLevel.EXPERT)
                            .hourlyRateCredits(java.math.BigDecimal.valueOf(15L))
                            .description(
                                    "I have 5 years of experience in Python and have built multiple production apps.")
                            .build());
                    userSkillTeachRepository.save(UserSkillTeach.builder()
                            .user(admin)
                            .skill(javaSkill)
                            .proficiencyLevel(com.university.skillswap.model.enums.SkillLevel.ADVANCED)
                            .hourlyRateCredits(java.math.BigDecimal.valueOf(20L))
                            .description("I've been working with Spring Boot for 3 years.")
                            .build());
                    System.out.println("Assigned skills to Admin.");
                }
            });
        }
    }

    @Transactional
    public void initializeUserStats() {
        userRepository.findAll().forEach(user -> {
            boolean updated = false;
            if (user.getCredits() == null) {
                user.setCredits(java.math.BigDecimal.valueOf(20.0));
                updated = true;
            }
            if (user.getAverageRating() == null) {
                user.setAverageRating(java.math.BigDecimal.ZERO);
                updated = true;
            }
            if (user.getTotalSessions() == null) {
                user.setTotalSessions(0);
                updated = true;
            }
            if (user.getTotalHoursLearned() == null) {
                user.setTotalHoursLearned(java.math.BigDecimal.ZERO);
                updated = true;
            }
            if (user.getTotalHoursTaught() == null) {
                user.setTotalHoursTaught(java.math.BigDecimal.ZERO);
                updated = true;
            }
            if (updated) {
                userRepository.save(user);
            }
        });
        System.out.println("User statistics initialized/updated.");
    }

    @Transactional
    public void seedUsers() {
        // Essential Accounts Configuration
        seedPlatformOwner();
        seedUniversityAdmin();
    }

    private void seedPlatformOwner() {
        University enicar = universityRepository.findByShortName("ENICarthage")
                .orElseThrow(
                        () -> new IllegalStateException("ENICarthage university must be seeded before Platform Owner"));

        Optional<User> existing = userRepository.findByEmail("admin@skillswap.com");
        User admin = existing.orElseGet(() -> User.builder()
                .email("admin@skillswap.com")
                .password(passwordEncoder.encode("admin123"))
                .accountStatus(AccountStatus.ACTIVE)
                .fullName("Platform Owner")
                .university(enicar)
                .credits(java.math.BigDecimal.valueOf(1000.0))
                .build());

        // Force password reset to ensure it's admin123
        // Force password reset to ensure it's admin123 for development
        admin.setPassword(passwordEncoder.encode("admin123"));
        User savedAdmin = userRepository.save(admin);

        roleRepository.findByName(RoleType.PLATFORM_OWNER).ifPresent(adminRole -> {
            if (userRoleRepository.findById(new UserRoleId(savedAdmin.getId(), adminRole.getId())).isEmpty()) {
                UserRole userRole = UserRole.builder()
                        .id(new UserRoleId(savedAdmin.getId(), adminRole.getId()))
                        .user(savedAdmin)
                        .role(adminRole)
                        .university(enicar)
                        .build();
                userRoleRepository.save(userRole);
                System.out.println("Platform Owner role assigned to: " + savedAdmin.getEmail());
            }
        });
    }

    private void seedUniversityAdmin() {
        Optional<University> uniOpt = universityRepository.findByShortName("ENICarthage");
        if (uniOpt.isEmpty()) {
            System.err.println("CRITICAL: ENICarthage university not found for seeding admin.");
            return;
        }
        University uni = uniOpt.get();

        Optional<User> existing = userRepository.findByEmail("admin@enicar.ucar.tn");
        User uniAdmin = existing.orElseGet(() -> User.builder()
                .email("admin@enicar.ucar.tn")
                .password(passwordEncoder.encode("admin123"))
                .accountStatus(AccountStatus.ACTIVE)
                .fullName("Administrator ENICAR")
                .university(uni)
                .credits(java.math.BigDecimal.valueOf(100.0))
                .build());

        // Force password reset to ensure it's admin123
        uniAdmin.setPassword(passwordEncoder.encode("admin123"));
        userRepository.save(uniAdmin);

        roleRepository.findByName(RoleType.UNIVERSITY_ADMIN).ifPresent(adminRole -> {
            if (userRoleRepository.findById(new UserRoleId(uniAdmin.getId(), adminRole.getId())).isEmpty()) {
                UserRole userRole = UserRole.builder()
                        .id(new UserRoleId(uniAdmin.getId(), adminRole.getId()))
                        .user(uniAdmin)
                        .role(adminRole)
                        .university(uni)
                        .build();
                userRoleRepository.save(userRole);
                System.out.println("University Admin role assigned.");
            }
        });
    }

    private void seedRoles() {
        if (roleRepository.count() == 0) {
            Arrays.stream(RoleType.values()).forEach(roleType -> {
                Role role = Role.builder()
                        .name(roleType)
                        .description("Default " + roleType + " role")
                        .build();
                roleRepository.save(role);
            });
            System.out.println("Default roles seeded.");
        }
    }

    private void seedUniversities() {
        if (universityRepository.findByShortName("ENICarthage").isEmpty()) {
            University enicarthage = University.builder()
                    .name("Ecole Nationale d'Ingénieurs de Carthage")
                    .shortName("ENICarthage")
                    .emailDomain("enicar.ucar.tn")
                    .country("Tunisia")
                    .city("Tunis")
                    .address("45 Rue des Entrepreneurs, Charguia II")
                    .autoVerify(false)
                    .logo("enicarthage_logo")
                    .color("#b91c1c") // Using a red/standard color
                    .studentsCount(3000)
                    .activeUsersCount(0)
                    .sessionsCount(0)
                    .build();
            universityRepository.save(enicarthage);
            System.out.println("Seeded ENICarthage");
        }
    }

    private void seedDepartments(University university) {
        if (departmentRepository.count() > 0)
            return;

        List<Department> depts = Arrays.asList(
                Department.builder().name("Génie Informatique").icon("💻").studentCountDescription("120 students/year")
                        .university(university).build(),
                Department.builder().name("Mécatronique").icon("🤖").studentCountDescription("100 students/year")
                        .university(university).build(),
                Department.builder().name("GSIL").icon("🏭").studentCountDescription("60 students/year")
                        .university(university).build(),
                Department.builder().name("Infotronique").icon("⚡").studentCountDescription("60-70 students/year")
                        .university(university).build());
        departmentRepository.saveAll(depts);
    }

    private void seedClubs(University university) {
        if (clubRepository.count() > 0)
            return;

        List<Club> clubs = Arrays.asList(
                Club.builder().name("JokerInfo").icon("🃏").descriptionKey("club1").university(university).build(),
                Club.builder().name("IEEE Student Branch").icon("🚀").descriptionKey("club2").university(university)
                        .build(),
                Club.builder().name("NETLinks").icon("🌐").descriptionKey("club3").university(university).build(),
                Club.builder().name("Melkart Junior Entreprise").icon("💼").descriptionKey("club4")
                        .university(university)
                        .build());
        clubRepository.saveAll(clubs);
    }
}
