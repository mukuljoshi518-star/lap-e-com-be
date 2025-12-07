// const mongoose = require("mongoose");
// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   createdAt: { type: Date, default: Date.now },
// });
// module.exports = mongoose.model("MongoUser", userSchema);

const { DataTypes } = require("sequelize");
const { sequelize } = require("../../myapp/config/db");
const User = sequelize.define("User", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  role: { type: DataTypes.INTEGER, allowNull: false },
  phoneNumber: {type: DataTypes.STRING, allowNull: false},
  
});

module.exports = User;
