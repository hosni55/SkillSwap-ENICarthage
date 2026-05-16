# 🌟 SkillSwap ENICarthage

![SkillSwap Logo](frontend/src/assets/logo-enicar.png)

> **Une plateforme moderne d'échange de compétences entre étudiants de l'ENICarthage.**

SkillSwap est une application web conçue pour faciliter le partage de connaissances au sein de la communauté étudiante. Basée sur un système de crédits, elle permet aux étudiants d'enseigner ce qu'ils maîtrisent en échange de points, qu'ils peuvent ensuite utiliser pour apprendre de nouvelles compétences auprès d'autres pairs.

---

## ✨ Fonctionnalités Clés

### 👨‍🎓 Pour les Étudiants
- **Dashboard Personnel** : Vue d'ensemble des sessions à venir et solde de crédits.
* **Système de Crédits** : Gagnez des points en enseignant, dépensez-les pour apprendre.
* **Catalogue de Compétences** : Explorez les domaines (Informatique, Design, Langues, etc.).
* **Messagerie Temps Réel** : Chat intégré pour organiser les sessions.
* **Système de Réservation** : Planification fluide des sessions d'échange.

### 🛡️ Pour les Administrateurs
- **Modération des Inscriptions** : Validation manuelle des comptes institutionnels (@enicar.ucar.tn).
* **Contrôle Qualité** : Approbation des compétences et sessions proposées.
* **Gestion des Litiges** : Système de résolution des conflits entre membres.
* **Statistiques Globales** : Suivi de l'engagement par département.

---

## 🚀 Stack Technique

| Technologie | Usage |
| :--- | :--- |
| **Angular 17** | Frontend (SPA) |
| **Spring Boot 3.2** | Backend (API REST) |
| **MySQL 8.0** | Base de données |
| **Tailwind CSS** | Design & UI Premium |
| **Spring Security + JWT** | Authentification & Sécurité |
| **WebSockets (STOMP)** | Messagerie en temps réel |

---

## 🛠️ Installation et Lancement

### Prérequis
- Java 17+
- Node.js 18+
- MySQL 8.0

### Backend
1. Naviguez dans le dossier `backend`.
2. Configurez votre base de données dans `src/main/resources/application.properties`.
3. Lancez l'application :
   ```bash
   mvn spring-boot:run
   ```

### Frontend
1. Naviguez dans le dossier `frontend`.
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Lancez le serveur de développement :
   ```bash
   npm start
   ```
4. Accédez à l'application via `http://localhost:4200`.

---

## 📁 Structure du Projet

```text
SkillSwap/
├── backend/            # API Spring Boot (Java)
│   ├── src/main/java   # Code source Java
│   └── src/resources   # Configuration & SQL
├── frontend/           # Application Angular 17
│   ├── src/app         # Composants & Services
│   └── src/assets      # Images & Styles
└── README.md           # Documentation du projet
```

---

## 📝 Auteurs
- **Équipe ENICarthage** - Développement & Design.

---
*Projet réalisé dans le cadre de l'innovation pédagogique à l'ENICarthage.*
