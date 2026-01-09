import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface AppraisalAttributes {
  id: string;
  studentId: string;
  appraisalType: 'QUARTERLY' | 'HALF_YEARLY' | 'ANNUAL' | 'SPECIAL';
  academicYear: string;
  period: string;
  overallGrade?: string;
  overallPercentage?: number;
  academicPerformance: object; // JSON object with subject-wise scores
  behavioralTraits: object; // JSON object with traits and ratings
  skillsAssessment: object; // JSON object with skills and levels
  strengths: string[];
  areasOfImprovement: string[];
  teacherRemarks?: string;
  coordinatorRemarks?: string;
  principalRemarks?: string;
  parentFeedback?: string;
  actionPlan?: string;
  nextReviewDate?: Date;
  conductedBy: string;
  approvedBy?: string;
  approvedAt?: Date;
  organizationId: string;
  status: 'DRAFT' | 'SUBMITTED' | 'REVIEWED' | 'APPROVED' | 'PUBLISHED';
  createdAt?: Date;
  updatedAt?: Date;
}

interface AppraisalCreationAttributes extends Optional<AppraisalAttributes, 'id' | 'status'> {}

class Appraisal extends Model<AppraisalAttributes, AppraisalCreationAttributes> implements AppraisalAttributes {
  public id!: string;
  public studentId!: string;
  public appraisalType!: 'QUARTERLY' | 'HALF_YEARLY' | 'ANNUAL' | 'SPECIAL';
  public academicYear!: string;
  public period!: string;
  public overallGrade?: string;
  public overallPercentage?: number;
  public academicPerformance!: object;
  public behavioralTraits!: object;
  public skillsAssessment!: object;
  public strengths!: string[];
  public areasOfImprovement!: string[];
  public teacherRemarks?: string;
  public coordinatorRemarks?: string;
  public principalRemarks?: string;
  public parentFeedback?: string;
  public actionPlan?: string;
  public nextReviewDate?: Date;
  public conductedBy!: string;
  public approvedBy?: string;
  public approvedAt?: Date;
  public organizationId!: string;
  public status!: 'DRAFT' | 'SUBMITTED' | 'REVIEWED' | 'APPROVED' | 'PUBLISHED';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Appraisal.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    studentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'students',
        key: 'id',
      },
    },
    appraisalType: {
      type: DataTypes.ENUM('QUARTERLY', 'HALF_YEARLY', 'ANNUAL', 'SPECIAL'),
      allowNull: false,
    },
    academicYear: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    period: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    overallGrade: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    overallPercentage: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
    },
    academicPerformance: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    behavioralTraits: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    skillsAssessment: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    strengths: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    areasOfImprovement: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    teacherRemarks: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    coordinatorRemarks: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    principalRemarks: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    parentFeedback: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    actionPlan: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    nextReviewDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    conductedBy: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    approvedBy: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    approvedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    organizationId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'organizations',
        key: 'id',
      },
    },
    status: {
      type: DataTypes.ENUM('DRAFT', 'SUBMITTED', 'REVIEWED', 'APPROVED', 'PUBLISHED'),
      defaultValue: 'DRAFT',
    },
  },
  {
    sequelize,
    tableName: 'appraisals',
    timestamps: true,
  }
);

export default Appraisal;

