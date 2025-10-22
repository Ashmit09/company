const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  role: {
    type: DataTypes.ENUM("admin", "wholesaler", "distributor"),
    allowNull: false,
  
  },

  invitedBy: {
    type: DataTypes.INTEGER, // foreign key -> User.id
    allowNull: true,
  },
}, {
  timestamps: true,
});

// Self association: who invited whom
User.belongsTo(User, { as: "inviter", foreignKey: "invitedBy" });
User.hasMany(User, { as: "invitees", foreignKey: "invitedBy" });

module.exports = User;
