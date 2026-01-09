import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface TimeSlotAttributes {
  id: string;
  name: string;
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  duration: number; // minutes
  slotType: 'CLASS' | 'BREAK' | 'LUNCH' | 'ASSEMBLY' | 'OTHER';
  organizationId: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface TimeSlotCreationAttributes extends Optional<TimeSlotAttributes, 'id' | 'isActive'> {}

class TimeSlot extends Model<TimeSlotAttributes, TimeSlotCreationAttributes> implements TimeSlotAttributes {
  public id!: string;
  public name!: string;
  public startTime!: string;
  public endTime!: string;
  public duration!: number;
  public slotType!: 'CLASS' | 'BREAK' | 'LUNCH' | 'ASSEMBLY' | 'OTHER';
  public organizationId!: string;
  public isActive!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

TimeSlot.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    startTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    slotType: {
      type: DataTypes.ENUM('CLASS', 'BREAK', 'LUNCH', 'ASSEMBLY', 'OTHER'),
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
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: 'time_slots',
    timestamps: true,
  }
);

export default TimeSlot;

