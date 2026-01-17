const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const QuestionsModel = sequelize.define(
  "QuestionsModel",
  {
    agr_sub_cat_ques_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    agr_sub_cat_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ques_label: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ques_opts: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ques_type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ques_status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ques_seq: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "agreement_category_ques", // Explicit DB table name
    timestamps: false, // Disable createdAt and updatedAt
    freezeTableName: true, // Prevent Sequelize from pluralizing table name
    underscored: true, // Use snake_case column names if applicable
  }
);
module.exports = QuestionsModel;
