const {DataType }= require('sequelize')
const sequelize = require('../config/db')
const Customers = require('./customers')
const Users = require('./users')

const Orders = sequelize.define('Orders' , {
    id: {
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    customerID : {
        type: DataType.INTEGER,
        references: {
            model: Customers,
            key: 'id'
        }
    },
    status : {
        type: DataType.STRING,
        allowNull : false,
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

module.exports = orders;