import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface TimetableEntryAttributes {
  id: string;
  timeSlotId: string;
  activityId: string;
  instructorId?: string;
  studentId?: string;
  gradeLevel?: string;
  section?: string;
  location?: string;
  dayOfWeek: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
  weekNumber?: number;
  startDate: Date;
  endDate: Date;
  recurrence: 'ONCE' | 'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY';
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'SCHEDULED' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  organizationId: string;
  createdBy: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface TimetableEntryCreationAttributes extends Optional<TimetableEntryAttributes, 'id' | 'priority' | 'status'> {}

class TimetableEntry extends Model<TimetableEntryAttributes, TimetableEntryCreationAttributes> implements TimetableEntryAttributes {
  public id!: string;
  public timeSlotId!: string;
  public activityId!: string;
  public instructorId?: string;
  public studentId?: string;
  public gradeLevel?: string;
  public section?: string;
  public location?: string;
  public dayOfWeek!: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
  public weekNumber?: number;
  public startDate!: Date;
  public endDate!: Date;
  public recurrence!: 'ONCE' | 'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY';
  public priority!: 'HIGH' | 'MEDIUM' | 'LOW';
  public status!: 'SCHEDULED' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
  public notes?: string;
  public organizationId!: string;
  public createdBy!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

TimetableEntry.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    timeSlotId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'time_slots',
        key: 'id',
      },
    },
    activityId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'activities',
        key: 'id',
      },
    },
    instructorId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    studentId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'students',
        key: 'id',
      },
    },
    gradeLevel: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    section: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    dayOfWeek: {
      type: DataTypes.ENUM('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'),
      allowNull: false,
    },
    weekNumber: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    recurrence: {
      type: DataTypes.ENUM('ONCE', 'DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'),
      allowNull: false,
    },
    priority: {
      type: DataTypes.ENUM('HIGH', 'MEDIUM', 'LOW'),
      defaultValue: 'MEDIUM',
    },
    status: {
      type: DataTypes.ENUM('SCHEDULED', 'ONGOING', 'COMPLETED', 'CANCELLED'),
      defaultValue: 'SCHEDULED',
    },
    notes: {
      type: DataTypes.TEXT,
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
    createdBy: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'timetable_entries',
    timestamps: true,
    indexes: [
      { fields: ['timeSlotId'] },
      { fields: ['activityId'] },
      { fields: ['instructorId'] },
      { fields: ['studentId'] },
      { fields: ['dayOfWeek'] },
      { fields: ['startDate', 'endDate'] },
      { fields: ['status'] },
    ],
  }
);

export default TimetableEntry;

