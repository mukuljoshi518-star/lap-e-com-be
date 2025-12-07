// const mongoose = require("mongoose");

// const productSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   price: { type: Number, required: true },
//   description: { type: String },
//   createdAt: { type: Date, default: Date.now },
// });

// module.exports = mongoose.model("MongoProduct", productSchema);

const { DataTypes } = require("sequelize");
const { sequelize } = require("../../myapp/config/db");
const Product = sequelize.define("Product", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false },
  description: { type: DataTypes.STRING, allowNull: true },
});

module.exports = Product;
