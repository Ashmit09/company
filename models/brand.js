const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Users = require('./user.js');

const Brands = sequelize.define(
  'Brands',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    brand: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    createdBy: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Users,
        key: 'id'
      }
    },
    modifiedAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    modifiedBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Users,
        key: 'id'
      }
    }
  },
  {
    timestamps: false // Disable Sequelize's auto createdAt/updatedAt
  }
);

module.exports = Brands;
