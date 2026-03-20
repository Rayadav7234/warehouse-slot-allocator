const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("warehouse_db", "root", "123456789", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

module.exports = sequelize;
