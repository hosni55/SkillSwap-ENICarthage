# 🎓 SkillSwap ENICarthage

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2+-6DB33F?style=for-the-badge&logo=spring&logoColor=white)](https://spring.io/projects/spring-boot)
[![Angular](https://img.shields.io/badge/Angular-17+-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0+-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)

**SkillSwap** is a premium peer-to-peer knowledge exchange platform specifically designed for the **ENICarthage** (National Engineering School of Carthage) student community. It empowers students to trade technical expertise, collaborate on projects, and bridge the gap between academic theory and industry skills.

---

## ✨ Key Features

- **🚀 Smart Skill Discovery:** Locate tutors in seconds with advanced search and categorization.
- **👨‍🏫 Interactive Tutor Profiles:** Beautifully designed public profiles showcasing expertise, bio, and shared skills.
- **📅 Session Management:** Book and manage learning sessions with a built-in moderation system.
- **💰 Credit-Based Economy:** A fair system where teaching earns you credits to learn from others.
- **🛡️ School-Verified Identity:** Exclusive access for ENICarthage students via institutional verification.
- **💬 Real-time Collaboration:** Integrated chat system for instant communication between peers.
- **🎨 Premium UI/UX:** A sleek, school-themed interface (Blue & White) optimized for a professional experience.

---

## 🛠️ Technology Stack

### **Frontend (The Visual Experience)**
- **Framework:** Angular 17 (Standalone Components)
- **Styling:** Tailwind CSS (Custom Design System)
- **State/Routing:** Reactive Angular Router & RXJS
- **Internationalization:** NGX-Translate (English & French support)

### **Backend (The Engine)**
- **Core:** Spring Boot 3.2 (Java 17)
- **Security:** Spring Security with JWT (Stateless Authentication)
- **Database:** MySQL with Spring Data JPA
- **Communication:** WebSockets for real-time notifications/chat

---

## 🏗️ Project Structure

```bash
├── backend/            # Spring Boot REST API
│   ├── src/main/java/  # Business logic & Controllers
│   └── pom.xml         # Maven Dependencies
├── frontend/           # Angular Web Application
│   ├── src/app/        # Components, Services, & Guards
│   └── tailwind.config # Custom branding & tokens
└── .gitignore          # Optimized for monorepo deployments
```

---

## 🚦 Getting Started

### **Prerequisites**
- Java 17+
- Node.js 18+ & NPM
- MySQL 8.0

### **1. Backend Setup**
1. Navigate to `backend/`.
2. Configure your database in `src/main/resources/application.properties`.
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

### **2. Frontend Setup**
1. Navigate to `frontend/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   Open [http://localhost:4200](http://localhost:4200) to view the app!

---

## 👥 Meet the Team
This project is a collaborative effort by **ENICarthage** engineering students.

---

## 📄 License
Internal Education Purpose - National Engineering School of Carthage.
