const sequelize = require("../config/db");
const Users = require("./user");
const Brands = require("./brand");

// Define associations here
Users.hasMany(Brands, {
  foreignKey: "createdBy",
  as: "createdBrands",
});

Brands.belongsTo(Users, {
  foreignKey: "createdBy",
  as: "creator",
});

module.exports = { sequelize, Users, Brands };
