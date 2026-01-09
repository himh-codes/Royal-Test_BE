import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../../config/database';

export interface PortfolioAttributes {
  id: string;
  studentId: string;
  title: string;
  description?: string;
  category: 'ACADEMIC' | 'ARTISTIC' | 'SPORTS' | 'PROJECT' | 'ACHIEVEMENT' | 'CERTIFICATE' | 'OTHER';
  content: object; // JSON object with rich content
  files: string[]; // Array of file IDs
  tags: string[];
  date: Date;
  visibility: 'PUBLIC' | 'PRIVATE' | 'ORGANIZATION';
  likes: number;
  views: number;
  comments: object[]; // JSON array of comments
  isHighlighted: boolean;
  organizationId: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  createdAt?: Date;
  updatedAt?: Date;
}

interface PortfolioCreationAttributes extends Optional<PortfolioAttributes, 'id' | 'likes' | 'views' | 'isHighlighted' | 'status'> {}

class Portfolio extends Model<PortfolioAttributes, PortfolioCreationAttributes> implements PortfolioAttributes {
  public id!: string;
  public studentId!: string;
  public title!: string;
  public description?: string;
  public category!: 'ACADEMIC' | 'ARTISTIC' | 'SPORTS' | 'PROJECT' | 'ACHIEVEMENT' | 'CERTIFICATE' | 'OTHER';
  public content!: object;
  public files!: string[];
  public tags!: string[];
  public date!: Date;
  public visibility!: 'PUBLIC' | 'PRIVATE' | 'ORGANIZATION';
  public likes!: number;
  public views!: number;
  public comments!: object[];
  public isHighlighted!: boolean;
  public organizationId!: string;
  public status!: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Portfolio.init(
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
    category: {
      type: DataTypes.ENUM('ACADEMIC', 'ARTISTIC', 'SPORTS', 'PROJECT', 'ACHIEVEMENT', 'CERTIFICATE', 'OTHER'),
      allowNull: false,
    },
    content: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    files: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    tags: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    visibility: {
      type: DataTypes.ENUM('PUBLIC', 'PRIVATE', 'ORGANIZATION'),
      allowNull: false,
    },
    likes: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    views: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    comments: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    isHighlighted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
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
    tableName: 'portfolios',
    timestamps: true,
  }
);

export default Portfolio;

