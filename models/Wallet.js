const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Wallet = sequelize.define("Wallet", {
    wallet_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: "address",
    },
    private_key: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "private_key",
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "user_id",
    }
}, {
    tableName: "wallets",
    timestamps: false,
});

module.exports = Wallet;
