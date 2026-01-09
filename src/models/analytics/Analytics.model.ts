import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface AnalyticsAttributes {
  id: string;
  entityType: 'USER' | 'STUDENT' | 'TEACHER' | 'ORGANIZATION' | 'TIMETABLE' | 'ASSESSMENT' | 'OTHER';
  entityId: string;
  metricType: 'ATTENDANCE' | 'PERFORMANCE' | 'ENGAGEMENT' | 'ACTIVITY' | 'USAGE' | 'GROWTH' | 'OTHER';
  metricName: string;
  metricValue: number;
  metricUnit?: string;
  dimensions: object; // JSON object with dimensional data (grade, subject, period, etc.)
  timestamp: Date;
  period: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
  organizationId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AnalyticsCreationAttributes extends Optional<AnalyticsAttributes, 'id'> {}

class Analytics extends Model<AnalyticsAttributes, AnalyticsCreationAttributes> implements AnalyticsAttributes {
  public id!: string;
  public entityType!: 'USER' | 'STUDENT' | 'TEACHER' | 'ORGANIZATION' | 'TIMETABLE' | 'ASSESSMENT' | 'OTHER';
  public entityId!: string;
  public metricType!: 'ATTENDANCE' | 'PERFORMANCE' | 'ENGAGEMENT' | 'ACTIVITY' | 'USAGE' | 'GROWTH' | 'OTHER';
  public metricName!: string;
  public metricValue!: number;
  public metricUnit?: string;
  public dimensions!: object;
  public timestamp!: Date;
  public period!: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
  public organizationId!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Analytics.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    entityType: {
      type: DataTypes.ENUM('USER', 'STUDENT', 'TEACHER', 'ORGANIZATION', 'TIMETABLE', 'ASSESSMENT', 'OTHER'),
      allowNull: false,
    },
    entityId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    metricType: {
      type: DataTypes.ENUM('ATTENDANCE', 'PERFORMANCE', 'ENGAGEMENT', 'ACTIVITY', 'USAGE', 'GROWTH', 'OTHER'),
      allowNull: false,
    },
    metricName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    metricValue: {
      type: DataTypes.DECIMAL(15, 4),
      allowNull: false,
    },
    metricUnit: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    dimensions: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    timestamp: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    period: {
      type: DataTypes.ENUM('DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY'),
      allowNull: false,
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
    tableName: 'analytics',
    timestamps: true,
    indexes: [
      { fields: ['entityType', 'entityId'] },
      { fields: ['metricType'] },
      { fields: ['timestamp'] },
      { fields: ['period'] },
      { fields: ['organizationId'] },
    ],
  }
);

export default Analytics;

