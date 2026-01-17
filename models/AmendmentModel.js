const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const AgreementAmendment = sequelize.define('AgreementAmendment', {
  amd_id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  agr_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  usr_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  amd_descp: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  status: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'agreement_amedment',  // Ensure this is not a typo
  freezeTableName: true,
  timestamps: false,
});

module.exports = AgreementAmendment;
