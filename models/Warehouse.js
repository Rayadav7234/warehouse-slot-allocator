const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Warehouse = sequelize.define("Warehouse", {
  name: DataTypes.STRING,
  aisles: DataTypes.INTEGER,
  racks: DataTypes.INTEGER,
  shelves: DataTypes.INTEGER,
});

module.exports = Warehouse;