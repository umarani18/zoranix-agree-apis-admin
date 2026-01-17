const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const BlogAssetsModel = sequelize.define(
  "BlogAssetsModel",
  {
    blog_assets_id : {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    usr_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    assets_img: {
      type: String,
      required: true
    },
    created_dt: {
      type: Date,
      required: true,
    },
  },
  {
    tableName: "blog_assets", // Explicit DB table name
    timestamps: false, // Disable createdAt and updatedAt
    freezeTableName: true, // Prevent Sequelize from pluralizing table name
    underscored: true, // Use snake_case column names if applicable
  }
);

module.exports = BlogAssetsModel;
