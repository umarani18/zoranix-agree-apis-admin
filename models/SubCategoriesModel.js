const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const SubCategoriesModel = sequelize.define(
  "SubCategoriesModel",
  {
    agr_sub_cat_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    agr_cat_id: {
      type: DataTypes.INTEGER,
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
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "agreement_categories_sub", // Explicit DB table name
    timestamps: false, // Disable createdAt and updatedAt
    freezeTableName: true, // Prevent Sequelize from pluralizing table name
    underscored: true, // Use snake_case column names if applicable
  }
);
module.exports = SubCategoriesModel;
