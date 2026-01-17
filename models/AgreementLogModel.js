const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const AgreementLog = sequelize.define("AgreementLog", {
  agr_log_id: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true,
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
  action: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: "agreement_log",   // Use exact table name
  freezeTableName: true,        // Prevent Sequelize from pluralizing
  timestamps: false,            // Disable createdAt and updatedAt
});

module.exports = AgreementLog;
