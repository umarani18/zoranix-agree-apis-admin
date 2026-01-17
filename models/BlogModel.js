const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const BlogModel = sequelize.define(
  "BlogModel",
  {
    blog_id : {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    usr_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    blog_title: {
      type: String,
      required: true,
    },
    blog_summary: {
      type: String,
      required: true,
    },
    blog_descp: {
      type: String,
      required: true,
    },
    img_caption: {
      type: String,
      required: true,
    },
    blog_img: {
      type: String,
      required: true
    },
    created_dt: {
      type: Date,
      required: true,
    },
    blog_status: {
      type: String,
      required: true,
      enum: ["active", "inactive"],
    },
    blog_seq: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    page_title: {
      type: String,
      required: false,
      defaultValue: null,
    },
    page_keywords: {
      type: String,
      required: false,
      defaultValue: null,
    },
    page_descp: {
      type: String,
      required: false,
      defaultValue: null,
    },
    blog_url: {
      type: String,
      required: false,
      defaultValue: null,
    },
  },
  {
    tableName: "blog_posts", // Explicit DB table name
    timestamps: false, // Disable createdAt and updatedAt
    freezeTableName: true, // Prevent Sequelize from pluralizing table name
    underscored: true, // Use snake_case column names if applicable
  }
);

module.exports = BlogModel;
