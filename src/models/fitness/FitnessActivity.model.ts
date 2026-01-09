import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface FitnessActivityAttributes {
  id: string;
  studentId: string;
  activityType: 'RUNNING' | 'YOGA' | 'SWIMMING' | 'CYCLING' | 'SPORTS' | 'GYM' | 'OTHER';
  activityName: string;
  duration: number; // minutes
  distance?: number; // kilometers
  calories?: number;
  heartRate?: number;
  notes?: string;
  performedAt: Date;
  recordedBy: string;
  organizationId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface FitnessActivityCreationAttributes extends Optional<FitnessActivityAttributes, 'id'> {}

class FitnessActivity extends Model<FitnessActivityAttributes, FitnessActivityCreationAttributes> implements FitnessActivityAttributes {
  public id!: string;
  public studentId!: string;
  public activityType!: 'RUNNING' | 'YOGA' | 'SWIMMING' | 'CYCLING' | 'SPORTS' | 'GYM' | 'OTHER';
  public activityName!: string;
  public duration!: number;
  public distance?: number;
  public calories?: number;
  public heartRate?: number;
  public notes?: string;
  public performedAt!: Date;
  public recordedBy!: string;
  public organizationId!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

FitnessActivity.init(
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
    activityType: {
      type: DataTypes.ENUM('RUNNING', 'YOGA', 'SWIMMING', 'CYCLING', 'SPORTS', 'GYM', 'OTHER'),
      allowNull: false,
    },
    activityName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    distance: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    calories: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    heartRate: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    performedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    recordedBy: {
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
    tableName: 'fitness_activities',
    timestamps: true,
  }
);

export default FitnessActivity;

