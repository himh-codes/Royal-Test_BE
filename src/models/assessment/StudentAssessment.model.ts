import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface StudentAssessmentAttributes {
  id: string;
  assessmentId: string;
  studentId: string;
  marksObtained: number;
  grade?: string;
  feedback?: string;
  submissionDate?: Date;
  evaluatedBy?: string;
  evaluatedAt?: Date;
  status: 'PENDING' | 'SUBMITTED' | 'EVALUATED' | 'REEVALUATION' | 'ABSENT';
  attachments?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

interface StudentAssessmentCreationAttributes extends Optional<StudentAssessmentAttributes, 'id' | 'status'> {}

class StudentAssessment extends Model<StudentAssessmentAttributes, StudentAssessmentCreationAttributes> implements StudentAssessmentAttributes {
  public id!: string;
  public assessmentId!: string;
  public studentId!: string;
  public marksObtained!: number;
  public grade?: string;
  public feedback?: string;
  public submissionDate?: Date;
  public evaluatedBy?: string;
  public evaluatedAt?: Date;
  public status!: 'PENDING' | 'SUBMITTED' | 'EVALUATED' | 'REEVALUATION' | 'ABSENT';
  public attachments?: string[];
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

StudentAssessment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    assessmentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'assessments',
        key: 'id',
      },
    },
    studentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'students',
        key: 'id',
      },
    },
    marksObtained: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    grade: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    feedback: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    submissionDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    evaluatedBy: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    evaluatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('PENDING', 'SUBMITTED', 'EVALUATED', 'REEVALUATION', 'ABSENT'),
      defaultValue: 'PENDING',
    },
    attachments: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: [],
    },
  },
  {
    sequelize,
    tableName: 'student_assessments',
    timestamps: true,
  }
);

export default StudentAssessment;

