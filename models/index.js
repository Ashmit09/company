const sequelize = require("../config/db");
const Users = require("./user");
const Brands = require("./brand");
const City = require("./city");
const Location = require("./location");
const Customers = require("./customers");

// Associations
City.hasMany(Location, { foreignKey: "city", as: "locations" });
Location.belongsTo(City, { foreignKey: "city", as: "cityData" });

Users.hasMany(Location, { foreignKey: "createdBy", as: "createdLocations" });
Location.belongsTo(Users, { foreignKey: "createdBy", as: "creator" });

Users.hasMany(Customers, { foreignKey: "createdBy", as: "createdCustomers" });
Customers.belongsTo(Users, { foreignKey: "createdBy", as: "creator" });

Location.hasMany(Customers, { foreignKey: "address", as: "customers" });
Customers.belongsTo(Location, { foreignKey: "addressId", as: "location" });

Users.hasMany(Brands, { foreignKey: "createdBy", as: "createdBrands" });
Brands.belongsTo(Users, { foreignKey: "createdBy", as: "creator" });

Users.hasMany(Brands, { foreignKey: "modifiedBy", as: "modifiedBrands" });
Brands.belongsTo(Users, { foreignKey: "modifiedBy", as: "modifier" });

Users.hasMany(City, { foreignKey: "createdBy", as: "createdCities" });
City.belongsTo(Users, { foreignKey: "createdBy", as: "creator" });

module.exports = { sequelize, Users, Brands, City, Location, Customers };
