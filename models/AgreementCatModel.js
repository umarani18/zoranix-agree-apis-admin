const { DataTypes } = require("sequelize");
const sequelize = require("../db");

// Agreement Category Model
const AgreementCatModel = sequelize.define("AgreementCatModel", {
  agr_cat_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  cat_label: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cat_status: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cat_seq: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: "agreement_categories", // Explicit DB table name
  timestamps: false, // Disable createdAt and updatedAt
  freezeTableName: true, // Prevent Sequelize from pluralizing table name
  underscored: true, // Use snake_case column names if applicable
});

module.exports = AgreementCatModel;
