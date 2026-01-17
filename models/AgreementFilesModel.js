const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const AgreementFiles = sequelize.define('AgreementFiles', {
  file_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  file_title: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  agr_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
  },
  usr_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
  },
  blob_cnt: {
    type: DataTypes.BLOB('long'),
    allowNull: true,
  },
  status: {
    type: DataTypes.TEXT,
    allowNull: true,
    defaultValue: 'active',
  },
  seq: {
    type: DataTypes.BIGINT,
    allowNull: true,
  },
}, {
  tableName: 'agreement_uploaded_files',
  freezeTableName: true,  // Prevent Sequelize from pluralizing table name
  timestamps: false,      // Disable automatic createdAt and updatedAt fields
});

module.exports = AgreementFiles;
