const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Allocation = sequelize.define("Allocation", {
  productId: DataTypes.INTEGER,
  slotId: DataTypes.INTEGER,
});

module.exports = Allocation;