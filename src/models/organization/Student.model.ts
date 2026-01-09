import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface StudentAttributes {
  id: string;
  userId: string;
  studentCode: string;
  admissionNumber: string;
  admissionDate: Date;
  organizationId: string;
  gradeLevel: string;
  section?: string;
  board: string; // CBSE, ICSE, IB, etc.
  academicYear: string;
  dateOfBirth: Date;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  bloodGroup?: string;
  nationality?: string;
  religion?: string;
  category?: string; // General, OBC, SC, ST, etc.
  guardianName: string;
  guardianRelation: string;
  guardianPhone: string;
  guardianEmail?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  medicalConditions?: string;
  allergies?: string;
  specialNeeds?: string;
  previousSchool?: string;
  transportRequired: boolean;
  hostelRequired: boolean;
  status: 'ACTIVE' | 'INACTIVE' | 'GRADUATED' | 'TRANSFERRED' | 'WITHDRAWN';
  createdAt?: Date;
  updatedAt?: Date;
}

interface StudentCreationAttributes extends Optional<StudentAttributes, 'id' | 'status' | 'transportRequired' | 'hostelRequired'> {}

class Student extends Model<StudentAttributes, StudentCreationAttributes> implements StudentAttributes {
  public id!: string;
  public userId!: string;
  public studentCode!: string;
  public admissionNumber!: string;
  public admissionDate!: Date;
  public organizationId!: string;
  public gradeLevel!: string;
  public section?: string;
  public board!: string;
  public academicYear!: string;
  public dateOfBirth!: Date;
  public gender!: 'MALE' | 'FEMALE' | 'OTHER';
  public bloodGroup?: string;
  public nationality?: string;
  public religion?: string;
  public category?: string;
  public guardianName!: string;
  public guardianRelation!: string;
  public guardianPhone!: string;
  public guardianEmail?: string;
  public emergencyContactName!: string;
  public emergencyContactPhone!: string;
  public address!: string;
  public city!: string;
  public state!: string;
  public postalCode!: string;
  public country!: string;
  public medicalConditions?: string;
  public allergies?: string;
  public specialNeeds?: string;
  public previousSchool?: string;
  public transportRequired!: boolean;
  public hostelRequired!: boolean;
  public status!: 'ACTIVE' | 'INACTIVE' | 'GRADUATED' | 'TRANSFERRED' | 'WITHDRAWN';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Student.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    studentCode: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    admissionNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    admissionDate: {
      type: DataTypes.DATE,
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
    gradeLevel: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    section: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    board: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    academicYear: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dateOfBirth: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    gender: {
      type: DataTypes.ENUM('MALE', 'FEMALE', 'OTHER'),
      allowNull: false,
    },
    bloodGroup: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    nationality: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    religion: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    guardianName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    guardianRelation: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    guardianPhone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    guardianEmail: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    emergencyContactName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    emergencyContactPhone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    state: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    postalCode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    medicalConditions: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    allergies: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    specialNeeds: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    previousSchool: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    transportRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    hostelRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'GRADUATED', 'TRANSFERRED', 'WITHDRAWN'),
      defaultValue: 'ACTIVE',
    },
  },
  {
    sequelize,
    tableName: 'students',
    timestamps: true,
    indexes: [
      { fields: ['studentCode'] },
      { fields: ['admissionNumber'] },
      { fields: ['organizationId'] },
      { fields: ['gradeLevel'] },
      { fields: ['status'] },
    ],
  }
);

export default Student;

