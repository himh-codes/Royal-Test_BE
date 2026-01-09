import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface ActivityAttributes {
  id: string;
  name: string;
  code: string;
  description?: string;
  domain: 'SPORTS' | 'ACADEMIC' | 'ARTS' | 'MEALS' | 'WELLNESS' | 'EXTRACURRICULAR' | 'OTHER';
  subDomain?: string;
  color?: string;
  organizationId: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ActivityCreationAttributes extends Optional<ActivityAttributes, 'id' | 'isActive'> {}

class Activity extends Model<ActivityAttributes, ActivityCreationAttributes> implements ActivityAttributes {
  public id!: string;
  public name!: string;
  public code!: string;
  public description?: string;
  public domain!: 'SPORTS' | 'ACADEMIC' | 'ARTS' | 'MEALS' | 'WELLNESS' | 'EXTRACURRICULAR' | 'OTHER';
  public subDomain?: string;
  public color?: string;
  public organizationId!: string;
  public isActive!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Activity.init(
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
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    domain: {
      type: DataTypes.ENUM('SPORTS', 'ACADEMIC', 'ARTS', 'MEALS', 'WELLNESS', 'EXTRACURRICULAR', 'OTHER'),
      allowNull: false,
    },
    subDomain: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    color: {
      type: DataTypes.STRING,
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
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: 'activities',
    timestamps: true,
  }
);

export default Activity;

