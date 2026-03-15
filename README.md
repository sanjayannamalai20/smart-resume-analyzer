# Smart Resume Analyzer

A full-stack web app that analyzes a resume PDF against a job description and returns a skill match score, matched skills, missing skills, and improvement suggestions.

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Bootstrap 5, Recharts     |
| Backend   | Java 17, Spring Boot 3, REST API    |
| Database  | MySQL 8                             |
| Parsing   | Apache Tika 2.9                     |
| State     | React Context API                   |

---

## Project Structure

```
resume-analyzer/
├── frontend/                  ← React app
│   └── src/
│       ├── App.jsx
│       ├── index.js
│       ├── index.css
│       ├── context/
│       │   └── AnalysisContext.js     ← Global state
│       ├── services/
│       │   └── apiService.js          ← Axios calls
│       ├── hooks/
│       │   └── useAnalysis.js         ← Custom hook
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── LoadingOverlay.jsx
│       │   ├── ResumeUploader.jsx     ← Drag & drop PDF
│       │   ├── JobDescInput.jsx
│       │   ├── MatchScoreCard.jsx     ← Animated score ring
│       │   ├── SkillsChart.jsx        ← Recharts bar chart
│       │   └── MissingSkillsList.jsx  ← Skill tags + suggestions
│       └── pages/
│           ├── UploadPage.jsx
│           ├── ResultsPage.jsx
│           └── HistoryPage.jsx
│
└── backend/                   ← Spring Boot app
    └── src/main/java/com/resumeanalyzer/
        ├── ResumeAnalyzerApplication.java
        ├── config/
        │   ├── CorsConfig.java
        │   └── JacksonConfig.java
        ├── controller/
        │   ├── AnalysisController.java
        │   └── GlobalExceptionHandler.java
        ├── service/
        │   ├── ResumeParserService.java   ← Apache Tika
        │   ├── SkillDictionary.java       ← Skill keyword map
        │   ├── MatchingService.java       ← Scoring algorithm
        │   └── AnalysisService.java       ← Pipeline + DB
        ├── model/
        │   ├── AnalysisRecord.java        ← JPA Entity
        │   ├── Skill.java
        │   └── Suggestion.java
        ├── dto/
        │   ├── AnalysisResultDTO.java
        │   └── AnalysisRequestDTO.java
        └── repository/
            └── AnalysisRepository.java
```

---

## Setup & Run

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8 running locally

---

### 1. MySQL — Create database

```sql
CREATE DATABASE resume_analyzer;
```

Tables are auto-created by Hibernate on first run (`spring.jpa.hibernate.ddl-auto=update`).

---

### 2. Backend — Spring Boot

```bash
cd backend

# Edit DB credentials first:
# src/main/resources/application.properties
# spring.datasource.password=your_password_here

mvn clean install
mvn spring-boot:run
```

Backend runs on: **http://localhost:8080**

**API Endpoints:**

| Method | URL                    | Description              |
|--------|------------------------|--------------------------|
| POST   | /api/analyze           | Upload resume + JD       |
| GET    | /api/history           | All past analyses        |
| GET    | /api/history/{id}      | Single analysis by ID    |
| DELETE | /api/history/{id}      | Delete a record          |
| GET    | /api/health            | Health check             |

---

### 3. Frontend — React

```bash
cd frontend
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

The `proxy` field in `package.json` forwards `/api/*` calls to Spring Boot automatically.

---

## How It Works

```
User uploads PDF + job description
           ↓
  Spring Boot receives multipart request
           ↓
  Apache Tika extracts resume text
           ↓
  SkillDictionary scans both texts
  (70+ skills across 7 categories)
           ↓
  MatchingService computes:
    • Matched skills (in JD ∩ resume)
    • Missing skills (in JD but not resume)
    • Score = matched / total JD skills × 100
    • Suggestions for top missing skills
           ↓
  Result saved to MySQL (AnalysisRecord)
           ↓
  JSON response → React displays:
    • Animated circular score
    • Skills bar chart (by category)
    • Matched / Missing skill tags
    • Improvement suggestions with priority
```

---

## Customizing Skills

To add more skills, edit `SkillDictionary.java`:

```java
register("docker compose", "Docker Compose", "DevOps");
register("figma",          "Figma",          "Design");
register("selenium",       "Selenium",       "Testing");
```

The format is: `keyword (lowercase)` → `canonical display name` → `category`.

---

## Resume Description (for your portfolio)

> **Smart Resume Analyzer** | Java, Spring Boot, React, MySQL
>
> • Developed a full-stack web application that parses resume PDFs using Apache Tika and compares extracted skills against job descriptions to calculate a match percentage.
> • Built REST APIs with Spring Boot and a React dashboard displaying matched skills, missing skills, and prioritized improvement suggestions.
> • Designed a skill matching algorithm covering 70+ technologies across 7 categories, persisting all results to MySQL for history tracking.
