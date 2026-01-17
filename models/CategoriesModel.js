const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const CategoriesModel = sequelize.define(
  "CategoriesModel",
  {
    agr_cat_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    cat_label: {
      type: String,
      required: true,
    },
    cat_status: {
      type: String,
      required: true,
      enum: ["active", "inactive"],
    },
    cat_seq: {
      type: DataTypes.INTEGER,
      required: true,
    },
  },
  {
    tableName: "agreement_categories", // Explicit DB table name
    timestamps: false, // Disable createdAt and updatedAt
    freezeTableName: true, // Prevent Sequelize from pluralizing table name
    underscored: true, // Use snake_case column names if applicable
  }
);

module.exports = CategoriesModel;
