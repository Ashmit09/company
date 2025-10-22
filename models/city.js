const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Users = require('./user.js');

const City = sequelize.define("City" , {
    id: {
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    city : {
        type: DataType.STRING,
        allowNull: false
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

module.exports = city;