const { DataTypes } = require('sequelize');
const sequelize = require('../db'); // Ensure correct path to Sequelize instance

const AgreementDetails = sequelize.define('AgreementDetails', {
  agr_id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  usr_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  agr_title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  agr_summary: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  agr_descp: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'active',
  },
  file_content: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'agreement_details', // Use this exact table name
  freezeTableName: true,          // Prevents Sequelize from pluralizing
  timestamps: false,              // Disables createdAt and updatedAt
});

module.exports = AgreementDetails;
