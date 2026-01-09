import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface AssessmentAttributes {
  id: string;
  title: string;
  description?: string;
  type: 'EXAM' | 'QUIZ' | 'ASSIGNMENT' | 'PROJECT' | 'PRESENTATION' | 'PRACTICAL' | 'OTHER';
  subject: string;
  gradeLevel: string;
  section?: string;
  totalMarks: number;
  passingMarks: number;
  duration?: number; // minutes
  assessmentDate: Date;
  submissionDate?: Date;
  instructions?: string;
  attachments?: string[];
  createdBy: string;
  organizationId: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ONGOING' | 'COMPLETED' | 'ARCHIVED';
  createdAt?: Date;
  updatedAt?: Date;
}

interface AssessmentCreationAttributes extends Optional<AssessmentAttributes, 'id' | 'status'> {}

class Assessment extends Model<AssessmentAttributes, AssessmentCreationAttributes> implements AssessmentAttributes {
  public id!: string;
  public title!: string;
  public description?: string;
  public type!: 'EXAM' | 'QUIZ' | 'ASSIGNMENT' | 'PROJECT' | 'PRESENTATION' | 'PRACTICAL' | 'OTHER';
  public subject!: string;
  public gradeLevel!: string;
  public section?: string;
  public totalMarks!: number;
  public passingMarks!: number;
  public duration?: number;
  public assessmentDate!: Date;
  public submissionDate?: Date;
  public instructions?: string;
  public attachments?: string[];
  public createdBy!: string;
  public organizationId!: string;
  public status!: 'DRAFT' | 'PUBLISHED' | 'ONGOING' | 'COMPLETED' | 'ARCHIVED';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Assessment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    type: {
      type: DataTypes.ENUM('EXAM', 'QUIZ', 'ASSIGNMENT', 'PROJECT', 'PRESENTATION', 'PRACTICAL', 'OTHER'),
      allowNull: false,
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gradeLevel: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    section: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    totalMarks: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    passingMarks: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    assessmentDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    submissionDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    instructions: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    attachments: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: [],
    },
    createdBy: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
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
      type: DataTypes.ENUM('DRAFT', 'PUBLISHED', 'ONGOING', 'COMPLETED', 'ARCHIVED'),
      defaultValue: 'DRAFT',
    },
  },
  {
    sequelize,
    tableName: 'assessments',
    timestamps: true,
  }
);

export default Assessment;

