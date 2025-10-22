const DataType = require('sequelize')
const sequelize = require('../config/db')


const Roles = sequelize.define('Roles' , {
    id: {
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    roles: {
        type: DataType.STRING,
        allowNull: false,
        unique : true
    },
    createdAt : {
        type: DataType.DATE,
        timestamps : true,
        allowNull: false
    },
    modifiedAt : {
        type: DataType.DATE,
        timestamps : true,
        allowNull: true
    },
    
},
{
    timestamps: false,
}
);

module.exports = Roles;