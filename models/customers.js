const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Location = require("./location")
const Users = require('./users')

const Customers = sequelize.define('Customers' , {
    id: {
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    Fname : {
        type: DataType.STRING,
        allowNull: false
    },
    Lname : {
        type: DataType.STRING,
        allowNull: true,
    },
    Email : {
        type: DataType.STRING,
        allowNull: true,
        unique : true
    },
    Phone : {
        type: DataType.STRING,
        allowNull: false,
        unique : true
    },
    address : {
        type: DataType.INTEGER,
        allowNull: false,
        references: {
            model: Location,
            key: 'id'
        }
    },
    createdAt : {
        type: DataType.DATE,
        timestamps : true,
        allowNull: false
    },
    createdBy : {
        type: DataType.INTEGER,
        allowNull: false,
        references : {
            model : Users,
            key : 'id'
        }
    },
    modifiedAt : {
        type: DataType.DATE,
        timestamps : true,
        allowNull: true
    },
    modifiedBy : {
        type: DataType.INTEGER,
        allowNull: true,
        references : {
            model : Users,
            key : 'id'
        }
    },
},
{
    timestamps: false
});

module.exports = customers;