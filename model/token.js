const { DataTypes } = require("sequelize");
const { sequelize } = require("../../myapp/config/db");

const Token = sequelize.define("Token", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false },
  description: { type: DataTypes.STRING, allowNull: true },
});

module.exports = Token;
