const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const AdminUser = sequelize.define("AdminUser", {
    admin_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    fname: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "fname",
    },
    lname: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "lname",
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: "email",
    },
    pswd: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "pswd",
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "status",
    },
    login_key: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
        field: "login_key",
    },
    created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: "created_at",
    }
}, {
    tableName: "admin_accounts",
    timestamps: false,
});

module.exports = AdminUser;
