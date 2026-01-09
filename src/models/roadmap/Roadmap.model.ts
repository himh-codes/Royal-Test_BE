import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface RoadmapAttributes {
  id: string;
  studentId: string;
  title: string;
  description?: string;
  targetDate: Date;
  category: 'ACADEMIC' | 'SKILL' | 'PERSONAL' | 'CAREER' | 'OTHER';
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'ON_HOLD';
  progress: number; // percentage 0-100
  milestones: object[]; // JSON array of milestones
  createdBy: string;
  organizationId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface RoadmapCreationAttributes extends Optional<RoadmapAttributes, 'id' | 'status' | 'progress'> {}

class Roadmap extends Model<RoadmapAttributes, RoadmapCreationAttributes> implements RoadmapAttributes {
  public id!: string;
  public studentId!: string;
  public title!: string;
  public description?: string;
  public targetDate!: Date;
  public category!: 'ACADEMIC' | 'SKILL' | 'PERSONAL' | 'CAREER' | 'OTHER';
  public status!: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'ON_HOLD';
  public progress!: number;
  public milestones!: object[];
  public createdBy!: string;
  public organizationId!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Roadmap.init(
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
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    targetDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    category: {
      type: DataTypes.ENUM('ACADEMIC', 'SKILL', 'PERSONAL', 'CAREER', 'OTHER'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'ON_HOLD'),
      defaultValue: 'NOT_STARTED',
    },
    progress: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
        max: 100,
      },
    },
    milestones: {
      type: DataTypes.JSONB,
      allowNull: false,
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
  },
  {
    sequelize,
    tableName: 'roadmaps',
    timestamps: true,
  }
);

export default Roadmap;

