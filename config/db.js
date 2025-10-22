const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,   // mydb
  process.env.DB_USER,   // root
  process.env.DB_PASS,   // your mysql password
  {
    host: process.env.DB_HOST,   // 127.0.0.1
    dialect: process.env.DB_DIALECT, // mysql
  }
);

module.exports = sequelize;
