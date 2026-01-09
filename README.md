# Royal Academy Management System - Backend

## 🏗️ Architecture

Backend built with **Node.js**, **Express**, **TypeScript**, **Sequelize ORM**, and **PostgreSQL**.

## 📦 Tech Stack

- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: better-auth
- **Authorization**: CASL
- **Validation**: Zod
- **API Documentation**: Swagger
- **Linter**: ESLint

## 🗂️ Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts           # Database connection config
│   ├── models/                   # Sequelize models
│   │   ├── auth/                 # Auth & User Service
│   │   │   ├── User.model.ts
│   │   │   └── Session.model.ts
│   │   ├── organization/         # Organization & Role Service
│   │   │   ├── Organization.model.ts
│   │   │   ├── Role.model.ts
│   │   │   ├── UserRole.model.ts
│   │   │   └── Student.model.ts
│   │   ├── timetable/            # Timetable Service
│   │   │   ├── TimeSlot.model.ts
│   │   │   ├── Activity.model.ts
│   │   │   └── TimetableEntry.model.ts
│   │   ├── lessonPlan/           # Lesson Plan Service
│   │   │   └── LessonPlan.model.ts
│   │   ├── roadmap/              # Roadmap & Growth Tracker
│   │   │   └── Roadmap.model.ts
│   │   ├── assessment/           # Assessment & Reports Service
│   │   │   ├── Assessment.model.ts
│   │   │   └── StudentAssessment.model.ts
│   │   ├── fitness/              # Fitness Service
│   │   │   └── FitnessActivity.model.ts
│   │   ├── learningResources/    # Learning Resources Service
│   │   │   └── LearningResource.model.ts
│   │   ├── appraisal/            # Appraisal Service
│   │   │   └── Appraisal.model.ts
│   │   ├── portfolio/            # Portfolio & Portrait Service
│   │   │   └── Portfolio.model.ts
│   │   ├── notification/         # Notification Service
│   │   │   └── Notification.model.ts
│   │   ├── analytics/            # Analytics & Insights Service
│   │   │   └── Analytics.model.ts
│   │   └── media/                # File & Media Service
│   │       └── File.model.ts
│   └── index.ts                  # Model exports
├── package.json
├── tsconfig.json
└── .eslintrc.json
```

## 🗄️ Database Schema

### Service Breakdown

#### 1. **Auth & User Service**
- `users` - User accounts with authentication
- `sessions` - Active user sessions and tokens

#### 2. **Organization & Role Service**
- `organizations` - Schools, branches, departments
- `roles` - Role definitions with permissions
- `user_roles` - User-role assignments
- `students` - Student profiles with comprehensive details

#### 3. **Timetable Service**
- `time_slots` - Time slot definitions
- `activities` - Activity/course catalog
- `timetable_entries` - Scheduled activities

#### 4. **Lesson Plan Service**
- `lesson_plans` - Teacher lesson plans

#### 5. **Roadmap & Growth Tracker Service**
- `roadmaps` - Student development roadmaps

#### 6. **Assessment & Reports Service**
- `assessments` - Assessment definitions
- `student_assessments` - Student results

#### 7. **Fitness Service**
- `fitness_activities` - Physical activity tracking

#### 8. **Learning Resources Service**
- `learning_resources` - Educational content library

#### 9. **Appraisal Service**
- `appraisals` - Student performance reviews

#### 10. **Portfolio & Portrait Service**
- `portfolios` - Student achievement portfolios

#### 11. **Notification Service**
- `notifications` - System notifications

#### 12. **Analytics & Insights Service**
- `analytics` - Metrics and analytics data

#### 13. **File & Media Service**
- `files` - File storage metadata

## 🚀 Getting Started

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Setup

Create a `.env` file in the backend directory:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=royal_academy
DB_USER=postgres
DB_PASSWORD=your_password

# Server
PORT=3000
NODE_ENV=development

# Auth
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d

# Better Auth
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000

# CORS
CORS_ORIGIN=http://localhost:5174
```

### 3. Database Setup

```bash
# Create database
createdb royal_academy

# Run migrations (coming soon)
npm run db:migrate

# Seed data (coming soon)
npm run db:seed
```

### 4. Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## 📚 API Documentation

Swagger documentation will be available at `http://localhost:3000/api-docs` (coming soon)

## 🔐 Authentication & Authorization

- **Authentication**: Implemented with `better-auth`
- **Authorization**: Implemented with `CASL` for fine-grained permissions
- **Session Management**: JWT-based with refresh tokens

## ✅ Validation

All API inputs validated using **Zod** schemas for type safety.

## 📊 Database Relationships

### Key Relationships

- `User` ↔ `Student` (One-to-One)
- `User` ↔ `UserRole` ↔ `Role` (Many-to-Many)
- `Organization` ↔ `Student` (One-to-Many)
- `Student` ↔ `TimetableEntry` (One-to-Many)
- `Student` ↔ `Assessment` (Many-to-Many through StudentAssessment)
- `User` ↔ `Notification` (One-to-Many)
- `File` ↔ Multiple entities (Polymorphic)

## 🛠️ Development

### Lint Code

```bash
npm run lint
```

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## 📝 Next Steps

1. ✅ Database Models - **COMPLETED**
2. ⏳ Database Migrations
3. ⏳ Model Associations/Relationships
4. ⏳ Controllers
5. ⏳ Routes
6. ⏳ Middleware (Auth, Validation, Error Handling)
7. ⏳ Services/Business Logic
8. ⏳ API Documentation (Swagger)
9. ⏳ Seed Data
10. ⏳ Unit Tests

## 📧 Contact

For questions or support, contact the development team.

---

**Built with ❤️ for The Royal Academy**

# Royal-Test_BE
