const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Product = sequelize.define("Product", {
  name: DataTypes.STRING,
  sku: DataTypes.STRING,
  size: DataTypes.STRING,
  weight: DataTypes.FLOAT,
});

module.exports = Product;