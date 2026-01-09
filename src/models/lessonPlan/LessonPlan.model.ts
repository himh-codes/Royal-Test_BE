import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface LessonPlanAttributes {
  id: string;
  title: string;
  description?: string;
  subject: string;
  gradeLevel: string;
  duration: number; // minutes
  objectives: string[];
  materials: string[];
  activities: object[]; // JSON array of activity steps
  assessment: string;
  homework?: string;
  teacherId: string;
  organizationId: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  createdAt?: Date;
  updatedAt?: Date;
}

interface LessonPlanCreationAttributes extends Optional<LessonPlanAttributes, 'id' | 'status'> {}

class LessonPlan extends Model<LessonPlanAttributes, LessonPlanCreationAttributes> implements LessonPlanAttributes {
  public id!: string;
  public title!: string;
  public description?: string;
  public subject!: string;
  public gradeLevel!: string;
  public duration!: number;
  public objectives!: string[];
  public materials!: string[];
  public activities!: object[];
  public assessment!: string;
  public homework?: string;
  public teacherId!: string;
  public organizationId!: string;
  public status!: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

LessonPlan.init(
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
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gradeLevel: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    objectives: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    materials: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    activities: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    assessment: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    homework: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    teacherId: {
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
      type: DataTypes.ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED'),
      defaultValue: 'DRAFT',
    },
  },
  {
    sequelize,
    tableName: 'lesson_plans',
    timestamps: true,
  }
);

export default LessonPlan;

