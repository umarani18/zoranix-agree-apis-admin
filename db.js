const { Sequelize } = require("sequelize");
require("dotenv").config(); // Load environment variables

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.HOST_NAME,
    dialect: "mysql",
    logging: false, // Set to true for debugging SQL queries
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log("MySQL Connected...");
    } catch (error) {
        console.error("MySQL Connection Error:", error);
    }
})();

module.exports = sequelize;
