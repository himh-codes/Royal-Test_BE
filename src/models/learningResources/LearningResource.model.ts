import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface LearningResourceAttributes {
  id: string;
  title: string;
  description?: string;
  type: 'VIDEO' | 'DOCUMENT' | 'AUDIO' | 'LINK' | 'PRESENTATION' | 'EBOOK' | 'INTERACTIVE' | 'OTHER';
  subject: string;
  gradeLevel?: string;
  topics: string[];
  url?: string;
  fileId?: string;
  thumbnailUrl?: string;
  duration?: number; // minutes for video/audio
  size?: number; // bytes
  format?: string;
  author: string;
  publisher?: string;
  publishedDate?: Date;
  tags: string[];
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  language: string;
  isPublic: boolean;
  views: number;
  downloads: number;
  rating?: number;
  uploadedBy: string;
  organizationId: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  createdAt?: Date;
  updatedAt?: Date;
}

interface LearningResourceCreationAttributes extends Optional<LearningResourceAttributes, 'id' | 'status' | 'views' | 'downloads' | 'isPublic'> {}

class LearningResource extends Model<LearningResourceAttributes, LearningResourceCreationAttributes> implements LearningResourceAttributes {
  public id!: string;
  public title!: string;
  public description?: string;
  public type!: 'VIDEO' | 'DOCUMENT' | 'AUDIO' | 'LINK' | 'PRESENTATION' | 'EBOOK' | 'INTERACTIVE' | 'OTHER';
  public subject!: string;
  public gradeLevel?: string;
  public topics!: string[];
  public url?: string;
  public fileId?: string;
  public thumbnailUrl?: string;
  public duration?: number;
  public size?: number;
  public format?: string;
  public author!: string;
  public publisher?: string;
  public publishedDate?: Date;
  public tags!: string[];
  public difficulty!: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  public language!: string;
  public isPublic!: boolean;
  public views!: number;
  public downloads!: number;
  public rating?: number;
  public uploadedBy!: string;
  public organizationId!: string;
  public status!: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

LearningResource.init(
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
    type: {
      type: DataTypes.ENUM('VIDEO', 'DOCUMENT', 'AUDIO', 'LINK', 'PRESENTATION', 'EBOOK', 'INTERACTIVE', 'OTHER'),
      allowNull: false,
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gradeLevel: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    topics: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    fileId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    thumbnailUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    size: {
      type: DataTypes.BIGINT,
      allowNull: true,
    },
    format: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    author: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    publisher: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    publishedDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    tags: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    difficulty: {
      type: DataTypes.ENUM('BEGINNER', 'INTERMEDIATE', 'ADVANCED'),
      allowNull: false,
    },
    language: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    views: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    downloads: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    rating: {
      type: DataTypes.DECIMAL(3, 2),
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
    status: {
      type: DataTypes.ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED'),
      defaultValue: 'DRAFT',
    },
  },
  {
    sequelize,
    tableName: 'learning_resources',
    timestamps: true,
  }
);

export default LearningResource;

