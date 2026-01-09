# Database Schema Documentation

## Overview

This document provides comprehensive details of the Royal Academy Management System database schema.

**Database**: PostgreSQL  
**Total Services**: 13  
**Total Tables**: 19

---

## 1. Auth & User Service

### `users`
User accounts and authentication information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| email | VARCHAR | UNIQUE, NOT NULL | User email address |
| password | VARCHAR | NOT NULL | Hashed password |
| firstName | VARCHAR | NOT NULL | User's first name |
| lastName | VARCHAR | NOT NULL | User's last name |
| phoneNumber | VARCHAR | NULL | Contact number |
| avatar | VARCHAR | NULL | Profile picture URL |
| isActive | BOOLEAN | DEFAULT true | Account status |
| isEmailVerified | BOOLEAN | DEFAULT false | Email verification status |
| lastLogin | TIMESTAMP | NULL | Last login timestamp |
| createdAt | TIMESTAMP | AUTO | Record creation time |
| updatedAt | TIMESTAMP | AUTO | Last update time |

### `sessions`
Active user sessions and authentication tokens.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| userId | UUID | FK → users.id | User reference |
| token | TEXT | NOT NULL | JWT access token |
| refreshToken | TEXT | NOT NULL | JWT refresh token |
| expiresAt | TIMESTAMP | NOT NULL | Token expiration |
| ipAddress | VARCHAR | NULL | Client IP address |
| userAgent | TEXT | NULL | Browser/client info |
| createdAt | TIMESTAMP | AUTO | Session start |
| updatedAt | TIMESTAMP | AUTO | Last activity |

---

## 2. Organization & Role Service

### `organizations`
Schools, branches, and organizational units.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| name | VARCHAR | NOT NULL | Organization name |
| code | VARCHAR | UNIQUE, NOT NULL | Unique org code |
| type | ENUM | NOT NULL | SCHOOL/BRANCH/DEPARTMENT |
| description | TEXT | NULL | Organization description |
| address | VARCHAR | NULL | Physical address |
| city | VARCHAR | NULL | City |
| state | VARCHAR | NULL | State/Province |
| country | VARCHAR | NULL | Country |
| postalCode | VARCHAR | NULL | ZIP/Postal code |
| phoneNumber | VARCHAR | NULL | Contact number |
| email | VARCHAR | NULL | Contact email |
| website | VARCHAR | NULL | Website URL |
| logo | VARCHAR | NULL | Logo URL |
| parentOrganizationId | UUID | FK → organizations.id | Parent org reference |
| isActive | BOOLEAN | DEFAULT true | Status |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

### `roles`
Role definitions with permissions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| name | VARCHAR | NOT NULL | Role name |
| code | VARCHAR | UNIQUE, NOT NULL | Role code |
| description | TEXT | NULL | Role description |
| permissions | JSONB | NOT NULL | Permission array |
| organizationId | UUID | FK → organizations.id | Organization reference |
| isActive | BOOLEAN | DEFAULT true | Status |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

### `user_roles`
User-role assignment mapping.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| userId | UUID | FK → users.id | User reference |
| roleId | UUID | FK → roles.id | Role reference |
| organizationId | UUID | FK → organizations.id | Organization reference |
| assignedAt | TIMESTAMP | DEFAULT NOW | Assignment time |
| assignedBy | UUID | FK → users.id | Assigner reference |
| expiresAt | TIMESTAMP | NULL | Expiration date |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

### `students`
Comprehensive student profiles and information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| userId | UUID | FK → users.id, UNIQUE | User account reference |
| studentCode | VARCHAR | UNIQUE, NOT NULL | Student code |
| admissionNumber | VARCHAR | UNIQUE, NOT NULL | Admission number |
| admissionDate | DATE | NOT NULL | Date of admission |
| organizationId | UUID | FK → organizations.id | School reference |
| gradeLevel | VARCHAR | NOT NULL | Current grade |
| section | VARCHAR | NULL | Section/class |
| board | VARCHAR | NOT NULL | Education board (CBSE/ICSE/IB) |
| academicYear | VARCHAR | NOT NULL | Academic year |
| dateOfBirth | DATE | NOT NULL | Birth date |
| gender | ENUM | NOT NULL | MALE/FEMALE/OTHER |
| bloodGroup | VARCHAR | NULL | Blood group |
| nationality | VARCHAR | NULL | Nationality |
| religion | VARCHAR | NULL | Religion |
| category | VARCHAR | NULL | Category (General/OBC/SC/ST) |
| guardianName | VARCHAR | NOT NULL | Guardian name |
| guardianRelation | VARCHAR | NOT NULL | Relationship |
| guardianPhone | VARCHAR | NOT NULL | Guardian contact |
| guardianEmail | VARCHAR | NULL | Guardian email |
| emergencyContactName | VARCHAR | NOT NULL | Emergency contact name |
| emergencyContactPhone | VARCHAR | NOT NULL | Emergency contact number |
| address | TEXT | NOT NULL | Residential address |
| city | VARCHAR | NOT NULL | City |
| state | VARCHAR | NOT NULL | State |
| postalCode | VARCHAR | NOT NULL | Postal code |
| country | VARCHAR | NOT NULL | Country |
| medicalConditions | TEXT | NULL | Medical conditions |
| allergies | TEXT | NULL | Known allergies |
| specialNeeds | TEXT | NULL | Special requirements |
| previousSchool | VARCHAR | NULL | Previous school |
| transportRequired | BOOLEAN | DEFAULT false | Transport need |
| hostelRequired | BOOLEAN | DEFAULT false | Hostel need |
| status | ENUM | DEFAULT 'ACTIVE' | ACTIVE/INACTIVE/GRADUATED/TRANSFERRED/WITHDRAWN |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

**Indexes**: studentCode, admissionNumber, organizationId, gradeLevel, status

---

## 3. Timetable Service

### `time_slots`
Defined time periods for scheduling.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| name | VARCHAR | NOT NULL | Slot name |
| startTime | TIME | NOT NULL | Start time (HH:MM) |
| endTime | TIME | NOT NULL | End time (HH:MM) |
| duration | INTEGER | NOT NULL | Duration (minutes) |
| slotType | ENUM | NOT NULL | CLASS/BREAK/LUNCH/ASSEMBLY/OTHER |
| organizationId | UUID | FK → organizations.id | Organization reference |
| isActive | BOOLEAN | DEFAULT true | Status |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

### `activities`
Activity/course catalog.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| name | VARCHAR | NOT NULL | Activity name |
| code | VARCHAR | UNIQUE, NOT NULL | Activity code |
| description | TEXT | NULL | Description |
| domain | ENUM | NOT NULL | SPORTS/ACADEMIC/ARTS/MEALS/WELLNESS/EXTRACURRICULAR/OTHER |
| subDomain | VARCHAR | NULL | Sub-domain |
| color | VARCHAR | NULL | Color code for UI |
| organizationId | UUID | FK → organizations.id | Organization reference |
| isActive | BOOLEAN | DEFAULT true | Status |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

### `timetable_entries`
Scheduled activities in the timetable.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| timeSlotId | UUID | FK → time_slots.id | Time slot reference |
| activityId | UUID | FK → activities.id | Activity reference |
| instructorId | UUID | FK → users.id, NULL | Instructor reference |
| studentId | UUID | FK → students.id, NULL | Student reference (if individual) |
| gradeLevel | VARCHAR | NULL | Target grade |
| section | VARCHAR | NULL | Target section |
| location | VARCHAR | NULL | Physical location |
| dayOfWeek | ENUM | NOT NULL | MONDAY-SUNDAY |
| weekNumber | INTEGER | NULL | Week number |
| startDate | DATE | NOT NULL | Start date |
| endDate | DATE | NOT NULL | End date |
| recurrence | ENUM | NOT NULL | ONCE/DAILY/WEEKLY/BIWEEKLY/MONTHLY |
| priority | ENUM | DEFAULT 'MEDIUM' | HIGH/MEDIUM/LOW |
| status | ENUM | DEFAULT 'SCHEDULED' | SCHEDULED/ONGOING/COMPLETED/CANCELLED |
| notes | TEXT | NULL | Additional notes |
| organizationId | UUID | FK → organizations.id | Organization reference |
| createdBy | UUID | FK → users.id | Creator reference |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

**Indexes**: timeSlotId, activityId, instructorId, studentId, dayOfWeek, [startDate, endDate], status

---

## 4. Lesson Plan Service

### `lesson_plans`
Teacher lesson plans and teaching materials.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| title | VARCHAR | NOT NULL | Lesson title |
| description | TEXT | NULL | Description |
| subject | VARCHAR | NOT NULL | Subject |
| gradeLevel | VARCHAR | NOT NULL | Target grade |
| duration | INTEGER | NOT NULL | Duration (minutes) |
| objectives | JSONB | NOT NULL | Learning objectives |
| materials | JSONB | NOT NULL | Required materials |
| activities | JSONB | NOT NULL | Activity steps |
| assessment | TEXT | NOT NULL | Assessment method |
| homework | TEXT | NULL | Homework assignment |
| teacherId | UUID | FK → users.id | Teacher reference |
| organizationId | UUID | FK → organizations.id | Organization reference |
| status | ENUM | DEFAULT 'DRAFT' | DRAFT/PUBLISHED/ARCHIVED |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

---

## 5. Roadmap & Growth Tracker Service

### `roadmaps`
Student development roadmaps and goals.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| studentId | UUID | FK → students.id | Student reference |
| title | VARCHAR | NOT NULL | Roadmap title |
| description | TEXT | NULL | Description |
| targetDate | DATE | NOT NULL | Target completion date |
| category | ENUM | NOT NULL | ACADEMIC/SKILL/PERSONAL/CAREER/OTHER |
| status | ENUM | DEFAULT 'NOT_STARTED' | NOT_STARTED/IN_PROGRESS/COMPLETED/ON_HOLD |
| progress | INTEGER | DEFAULT 0 | Progress percentage (0-100) |
| milestones | JSONB | NOT NULL | Milestone array |
| createdBy | UUID | FK → users.id | Creator reference |
| organizationId | UUID | FK → organizations.id | Organization reference |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

---

## 6. Assessment & Reports Service

### `assessments`
Assessment definitions (exams, quizzes, assignments).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| title | VARCHAR | NOT NULL | Assessment title |
| description | TEXT | NULL | Description |
| type | ENUM | NOT NULL | EXAM/QUIZ/ASSIGNMENT/PROJECT/PRESENTATION/PRACTICAL/OTHER |
| subject | VARCHAR | NOT NULL | Subject |
| gradeLevel | VARCHAR | NOT NULL | Target grade |
| section | VARCHAR | NULL | Target section |
| totalMarks | DECIMAL(10,2) | NOT NULL | Maximum marks |
| passingMarks | DECIMAL(10,2) | NOT NULL | Passing threshold |
| duration | INTEGER | NULL | Duration (minutes) |
| assessmentDate | DATE | NOT NULL | Assessment date |
| submissionDate | DATE | NULL | Submission deadline |
| instructions | TEXT | NULL | Instructions |
| attachments | JSONB | NULL | Attachment URLs |
| createdBy | UUID | FK → users.id | Creator reference |
| organizationId | UUID | FK → organizations.id | Organization reference |
| status | ENUM | DEFAULT 'DRAFT' | DRAFT/PUBLISHED/ONGOING/COMPLETED/ARCHIVED |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

### `student_assessments`
Student assessment submissions and results.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| assessmentId | UUID | FK → assessments.id | Assessment reference |
| studentId | UUID | FK → students.id | Student reference |
| marksObtained | DECIMAL(10,2) | NOT NULL | Marks scored |
| grade | VARCHAR | NULL | Letter grade |
| feedback | TEXT | NULL | Teacher feedback |
| submissionDate | DATE | NULL | Submission date |
| evaluatedBy | UUID | FK → users.id, NULL | Evaluator reference |
| evaluatedAt | DATE | NULL | Evaluation date |
| status | ENUM | DEFAULT 'PENDING' | PENDING/SUBMITTED/EVALUATED/REEVALUATION/ABSENT |
| attachments | JSONB | NULL | Submission files |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

---

## 7. Fitness Service

### `fitness_activities`
Physical activity tracking for students.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| studentId | UUID | FK → students.id | Student reference |
| activityType | ENUM | NOT NULL | RUNNING/YOGA/SWIMMING/CYCLING/SPORTS/GYM/OTHER |
| activityName | VARCHAR | NOT NULL | Activity name |
| duration | INTEGER | NOT NULL | Duration (minutes) |
| distance | DECIMAL(10,2) | NULL | Distance (km) |
| calories | INTEGER | NULL | Calories burned |
| heartRate | INTEGER | NULL | Average heart rate |
| notes | TEXT | NULL | Additional notes |
| performedAt | TIMESTAMP | NOT NULL | Activity timestamp |
| recordedBy | UUID | FK → users.id | Recorder reference |
| organizationId | UUID | FK → organizations.id | Organization reference |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

---

## 8. Learning Resources Service

### `learning_resources`
Educational content library.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| title | VARCHAR | NOT NULL | Resource title |
| description | TEXT | NULL | Description |
| type | ENUM | NOT NULL | VIDEO/DOCUMENT/AUDIO/LINK/PRESENTATION/EBOOK/INTERACTIVE/OTHER |
| subject | VARCHAR | NOT NULL | Subject |
| gradeLevel | VARCHAR | NULL | Target grade |
| topics | JSONB | NOT NULL | Topic tags |
| url | VARCHAR | NULL | External URL |
| fileId | UUID | NULL | File reference |
| thumbnailUrl | VARCHAR | NULL | Thumbnail URL |
| duration | INTEGER | NULL | Duration (minutes) |
| size | BIGINT | NULL | File size (bytes) |
| format | VARCHAR | NULL | File format |
| author | VARCHAR | NOT NULL | Content author |
| publisher | VARCHAR | NULL | Publisher |
| publishedDate | DATE | NULL | Publish date |
| tags | JSONB | NOT NULL | Search tags |
| difficulty | ENUM | NOT NULL | BEGINNER/INTERMEDIATE/ADVANCED |
| language | VARCHAR | NOT NULL | Content language |
| isPublic | BOOLEAN | DEFAULT false | Public access |
| views | INTEGER | DEFAULT 0 | View count |
| downloads | INTEGER | DEFAULT 0 | Download count |
| rating | DECIMAL(3,2) | NULL | Average rating |
| uploadedBy | UUID | FK → users.id | Uploader reference |
| organizationId | UUID | FK → organizations.id | Organization reference |
| status | ENUM | DEFAULT 'DRAFT' | DRAFT/PUBLISHED/ARCHIVED |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

---

## 9. Appraisal Service

### `appraisals`
Comprehensive student performance appraisals.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| studentId | UUID | FK → students.id | Student reference |
| appraisalType | ENUM | NOT NULL | QUARTERLY/HALF_YEARLY/ANNUAL/SPECIAL |
| academicYear | VARCHAR | NOT NULL | Academic year |
| period | VARCHAR | NOT NULL | Appraisal period |
| overallGrade | VARCHAR | NULL | Overall grade |
| overallPercentage | DECIMAL(5,2) | NULL | Overall percentage |
| academicPerformance | JSONB | NOT NULL | Subject-wise scores |
| behavioralTraits | JSONB | NOT NULL | Behavior ratings |
| skillsAssessment | JSONB | NOT NULL | Skills evaluation |
| strengths | JSONB | NOT NULL | Identified strengths |
| areasOfImprovement | JSONB | NOT NULL | Improvement areas |
| teacherRemarks | TEXT | NULL | Teacher comments |
| coordinatorRemarks | TEXT | NULL | Coordinator comments |
| principalRemarks | TEXT | NULL | Principal comments |
| parentFeedback | TEXT | NULL | Parent feedback |
| actionPlan | TEXT | NULL | Development action plan |
| nextReviewDate | DATE | NULL | Next review date |
| conductedBy | UUID | FK → users.id | Conductor reference |
| approvedBy | UUID | FK → users.id, NULL | Approver reference |
| approvedAt | DATE | NULL | Approval date |
| organizationId | UUID | FK → organizations.id | Organization reference |
| status | ENUM | DEFAULT 'DRAFT' | DRAFT/SUBMITTED/REVIEWED/APPROVED/PUBLISHED |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

---

## 10. Portfolio & Portrait Service

### `portfolios`
Student achievement portfolios and showcases.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| studentId | UUID | FK → students.id | Student reference |
| title | VARCHAR | NOT NULL | Portfolio title |
| description | TEXT | NULL | Description |
| category | ENUM | NOT NULL | ACADEMIC/ARTISTIC/SPORTS/PROJECT/ACHIEVEMENT/CERTIFICATE/OTHER |
| content | JSONB | NOT NULL | Rich content |
| files | JSONB | NOT NULL | File IDs array |
| tags | JSONB | NOT NULL | Tag array |
| date | DATE | NOT NULL | Portfolio date |
| visibility | ENUM | NOT NULL | PUBLIC/PRIVATE/ORGANIZATION |
| likes | INTEGER | DEFAULT 0 | Like count |
| views | INTEGER | DEFAULT 0 | View count |
| comments | JSONB | NOT NULL | Comments array |
| isHighlighted | BOOLEAN | DEFAULT false | Featured status |
| organizationId | UUID | FK → organizations.id | Organization reference |
| status | ENUM | DEFAULT 'DRAFT' | DRAFT/PUBLISHED/ARCHIVED |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

---

## 11. Notification Service

### `notifications`
System notifications for users.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| userId | UUID | FK → users.id | Recipient reference |
| type | ENUM | NOT NULL | INFO/WARNING/ERROR/SUCCESS/ANNOUNCEMENT/REMINDER/MESSAGE |
| title | VARCHAR | NOT NULL | Notification title |
| message | TEXT | NOT NULL | Notification content |
| category | ENUM | NOT NULL | ACADEMIC/TIMETABLE/ASSESSMENT/APPRAISAL/ATTENDANCE/EVENT/GENERAL/OTHER |
| priority | ENUM | NOT NULL | LOW/MEDIUM/HIGH/URGENT |
| metadata | JSONB | NULL | Additional data |
| actionUrl | VARCHAR | NULL | Action link |
| isRead | BOOLEAN | DEFAULT false | Read status |
| readAt | DATE | NULL | Read timestamp |
| expiresAt | DATE | NULL | Expiration date |
| sentBy | UUID | FK → users.id, NULL | Sender reference |
| organizationId | UUID | FK → organizations.id | Organization reference |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

**Indexes**: userId, isRead, type, priority, createdAt

---

## 12. Analytics & Insights Service

### `analytics`
Metrics and analytics data storage.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| entityType | ENUM | NOT NULL | USER/STUDENT/TEACHER/ORGANIZATION/TIMETABLE/ASSESSMENT/OTHER |
| entityId | UUID | NOT NULL | Entity reference |
| metricType | ENUM | NOT NULL | ATTENDANCE/PERFORMANCE/ENGAGEMENT/ACTIVITY/USAGE/GROWTH/OTHER |
| metricName | VARCHAR | NOT NULL | Metric name |
| metricValue | DECIMAL(15,4) | NOT NULL | Metric value |
| metricUnit | VARCHAR | NULL | Unit of measurement |
| dimensions | JSONB | NOT NULL | Dimensional data |
| timestamp | TIMESTAMP | NOT NULL | Metric timestamp |
| period | ENUM | NOT NULL | DAILY/WEEKLY/MONTHLY/QUARTERLY/YEARLY |
| organizationId | UUID | FK → organizations.id | Organization reference |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

**Indexes**: [entityType, entityId], metricType, timestamp, period, organizationId

---

## 13. File & Media Service

### `files`
File storage metadata and references.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| fileName | VARCHAR | NOT NULL | Stored filename |
| originalName | VARCHAR | NOT NULL | Original filename |
| mimeType | VARCHAR | NOT NULL | MIME type |
| size | BIGINT | NOT NULL | File size (bytes) |
| path | VARCHAR | NOT NULL | Storage path |
| url | VARCHAR | NOT NULL | Access URL |
| thumbnailUrl | VARCHAR | NULL | Thumbnail URL |
| category | ENUM | NOT NULL | DOCUMENT/IMAGE/VIDEO/AUDIO/ARCHIVE/OTHER |
| extension | VARCHAR | NOT NULL | File extension |
| checksum | VARCHAR | NOT NULL | File checksum/hash |
| metadata | JSONB | NULL | File metadata |
| entityType | VARCHAR | NULL | Associated entity type |
| entityId | UUID | NULL | Associated entity ID |
| uploadedBy | UUID | FK → users.id | Uploader reference |
| organizationId | UUID | FK → organizations.id | Organization reference |
| isPublic | BOOLEAN | DEFAULT false | Public access |
| downloads | INTEGER | DEFAULT 0 | Download count |
| views | INTEGER | DEFAULT 0 | View count |
| status | ENUM | DEFAULT 'ACTIVE' | ACTIVE/ARCHIVED/DELETED |
| createdAt | TIMESTAMP | AUTO | Creation time |
| updatedAt | TIMESTAMP | AUTO | Update time |

**Indexes**: uploadedBy, category, [entityType, entityId], status

---

## Relationships Summary

### Primary Relationships

1. **User → Student** (One-to-One)
2. **Organization → Student** (One-to-Many)
3. **User → UserRole → Role** (Many-to-Many)
4. **Student → TimetableEntry** (One-to-Many)
5. **Student → StudentAssessment → Assessment** (Many-to-Many)
6. **Student → Roadmap** (One-to-Many)
7. **Student → FitnessActivity** (One-to-Many)
8. **Student → Appraisal** (One-to-Many)
9. **Student → Portfolio** (One-to-Many)
10. **User → Notification** (One-to-Many)
11. **File → Multiple Entities** (Polymorphic via entityType/entityId)

---

**Document Version**: 1.0  
**Last Updated**: January 2026  
**Status**: Initial Schema Design Complete

