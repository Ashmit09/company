const { DataTypes } = require("sequelize");
const sequelize = require('../config/db');
const City = require("./city");
const Users = require('./user');

const Location = sequelize.define('Location', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cityId: {  // ⚠️ make sure field name matches associations in index.js
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Cities', // ✅ must be the actual table name or model name string
      key: 'id',
    },
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  createdBy: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id',
    },
  },
  modifiedAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  modifiedBy: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'Users',
      key: 'id',
    },
  },
}, {
  timestamps: false,
});

module.exports = Location;
