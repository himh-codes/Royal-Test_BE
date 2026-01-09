import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface FileAttributes {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  size: number; // bytes
  path: string;
  url: string;
  thumbnailUrl?: string;
  category: 'DOCUMENT' | 'IMAGE' | 'VIDEO' | 'AUDIO' | 'ARCHIVE' | 'OTHER';
  extension: string;
  checksum: string;
  metadata?: object; // JSON object with file metadata (dimensions, duration, etc.)
  entityType?: string; // Associated entity type (Student, LessonPlan, Portfolio, etc.)
  entityId?: string; // Associated entity ID
  uploadedBy: string;
  organizationId: string;
  isPublic: boolean;
  downloads: number;
  views: number;
  status: 'ACTIVE' | 'ARCHIVED' | 'DELETED';
  createdAt?: Date;
  updatedAt?: Date;
}

interface FileCreationAttributes extends Optional<FileAttributes, 'id' | 'isPublic' | 'downloads' | 'views' | 'status'> {}

class File extends Model<FileAttributes, FileCreationAttributes> implements FileAttributes {
  public id!: string;
  public fileName!: string;
  public originalName!: string;
  public mimeType!: string;
  public size!: number;
  public path!: string;
  public url!: string;
  public thumbnailUrl?: string;
  public category!: 'DOCUMENT' | 'IMAGE' | 'VIDEO' | 'AUDIO' | 'ARCHIVE' | 'OTHER';
  public extension!: string;
  public checksum!: string;
  public metadata?: object;
  public entityType?: string;
  public entityId?: string;
  public uploadedBy!: string;
  public organizationId!: string;
  public isPublic!: boolean;
  public downloads!: number;
  public views!: number;
  public status!: 'ACTIVE' | 'ARCHIVED' | 'DELETED';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

File.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    fileName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    originalName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mimeType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    size: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    path: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    thumbnailUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    category: {
      type: DataTypes.ENUM('DOCUMENT', 'IMAGE', 'VIDEO', 'AUDIO', 'ARCHIVE', 'OTHER'),
      allowNull: false,
    },
    extension: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    checksum: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    entityType: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    entityId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    uploadedBy: {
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
    isPublic: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    downloads: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    views: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'ARCHIVED', 'DELETED'),
      defaultValue: 'ACTIVE',
    },
  },
  {
    sequelize,
    tableName: 'files',
    timestamps: true,
    indexes: [
      { fields: ['uploadedBy'] },
      { fields: ['category'] },
      { fields: ['entityType', 'entityId'] },
      { fields: ['status'] },
    ],
  }
);

export default File;

