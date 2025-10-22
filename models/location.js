const { DataTypes } = require("sequelize");
const sequelize = require('../config/db')
const City = require("./city")
const Users = require('./users')


const Location = sequelize.define('Location' , {
    id: {
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    address: {
        type: DataType.STRING,
        allowNull: false
    },
    city: {
        type: DataType.INTEGER,
        allowNull: false,
        references: {
            model: City,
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
    timestamps: false,

});

module.exports = location