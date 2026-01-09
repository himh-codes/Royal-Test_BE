import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface NotificationAttributes {
  id: string;
  userId: string;
  type: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS' | 'ANNOUNCEMENT' | 'REMINDER' | 'MESSAGE';
  title: string;
  message: string;
  category: 'ACADEMIC' | 'TIMETABLE' | 'ASSESSMENT' | 'APPRAISAL' | 'ATTENDANCE' | 'EVENT' | 'GENERAL' | 'OTHER';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  metadata?: object; // JSON object with additional data (links, references, etc.)
  actionUrl?: string;
  isRead: boolean;
  readAt?: Date;
  expiresAt?: Date;
  sentBy?: string;
  organizationId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface NotificationCreationAttributes extends Optional<NotificationAttributes, 'id' | 'isRead'> {}

class Notification extends Model<NotificationAttributes, NotificationCreationAttributes> implements NotificationAttributes {
  public id!: string;
  public userId!: string;
  public type!: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS' | 'ANNOUNCEMENT' | 'REMINDER' | 'MESSAGE';
  public title!: string;
  public message!: string;
  public category!: 'ACADEMIC' | 'TIMETABLE' | 'ASSESSMENT' | 'APPRAISAL' | 'ATTENDANCE' | 'EVENT' | 'GENERAL' | 'OTHER';
  public priority!: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  public metadata?: object;
  public actionUrl?: string;
  public isRead!: boolean;
  public readAt?: Date;
  public expiresAt?: Date;
  public sentBy?: string;
  public organizationId!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Notification.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    type: {
      type: DataTypes.ENUM('INFO', 'WARNING', 'ERROR', 'SUCCESS', 'ANNOUNCEMENT', 'REMINDER', 'MESSAGE'),
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    category: {
      type: DataTypes.ENUM('ACADEMIC', 'TIMETABLE', 'ASSESSMENT', 'APPRAISAL', 'ATTENDANCE', 'EVENT', 'GENERAL', 'OTHER'),
      allowNull: false,
    },
    priority: {
      type: DataTypes.ENUM('LOW', 'MEDIUM', 'HIGH', 'URGENT'),
      allowNull: false,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    actionUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isRead: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    readAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    sentBy: {
      type: DataTypes.UUID,
      allowNull: true,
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
    tableName: 'notifications',
    timestamps: true,
    indexes: [
      { fields: ['userId'] },
      { fields: ['isRead'] },
      { fields: ['type'] },
      { fields: ['priority'] },
      { fields: ['createdAt'] },
    ],
  }
);

export default Notification;

