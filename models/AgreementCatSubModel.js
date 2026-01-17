const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const AgreementCatSubModel = sequelize.define("AgreementCatSubModel", {
  agr_sub_cat_id: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  agr_cat_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
  },
  sub_label: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sub_descp: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sub_status: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sub_seq: {
    type: DataTypes.BIGINT,
    allowNull: false,
  },
}, {
  tableName: "agreement_categories_sub", // Prevent Sequelize from pluralizing table name
  freezeTableName: true,                 // Ensures table name is used as-is
  timestamps: false                      // Disables createdAt and updatedAt
});

module.exports = AgreementCatSubModel;
