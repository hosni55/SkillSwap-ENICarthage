# SkillSwap Tunisia - Reimagined for Local Universities

SkillSwap Tunisia is a platform connecting Tunisian university students to swap skills, bridging the gap between theoretical learning and practical market needs.

## Tech Stack
- **Frontend:** Angular 17+ (Material Design, NgRx)
- **Backend:** Spring Boot 3.2+ (Java 17, Spring Security, JWT)
- **Database:** MySQL 8.0
- **Real-time:** WebSocket / Socket.IO

## Project Structure
- `backend/`: Spring Boot Application (Maven)
- `frontend/`: Angular Application

## Getting Started

### Backend (Spring Boot)
1.  Navigate to `backend/`.
2.  Update `src/main/resources/application.properties` with your MySQL credentials.
3.  Open the project in IntelliJ IDEA as a Maven project.
4.  Run `SkillSwapBackendApplication.java`.

### Frontend (Angular)
1.  Navigate to `frontend/`.
2.  Run `npm install` (if node_modules is missing).
3.  Run `npm start` to serve the application on `http://localhost:4200`.

## Features
- **User Profiles:** Student integration (Esprit, INSAT, etc.)
- **Skill Marketplace:** Offer and Request skills.
- **Real-time Chat:** Communicate with other students.
- **Identity Verification:** University email verification.
