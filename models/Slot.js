const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Slot = sequelize.define("Slot", {
  aisle: DataTypes.INTEGER,
  rack: DataTypes.INTEGER,
  shelf: DataTypes.INTEGER,
  isOccupied: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

module.exports = Slot;