const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Participant = sequelize.define('Participant', {
  tmp_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  agr_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
  },
  usr_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
  },
  usr_sign: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: null,
  },
  amd_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: null,
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  inq_id: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  signed_at: {
    type: DataTypes.DATE,
    allowNull: true, // Fix: must be true to allow default of ''
    defaultValue: null, // Fix: '' is invalid for DATE
  },
}, {
  tableName: 'agreement_participants', // Prevent Sequelize pluralization
  freezeTableName: true,
  timestamps: false, // Disables Sequelize-managed timestamps
});

module.exports = Participant;
