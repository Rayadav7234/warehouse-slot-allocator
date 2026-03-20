const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const sequelize = require("./config/db");
const routes = require("./routes");


require("./models/Warehouse");
require("./models/product");
require("./models/Slot");
require("./models/Allocation");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api", routes);

sequelize.authenticate()
  .then(() => {
    console.log(" Database connected");

    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log(" Tables synced");

    app.listen(3000, () => {
      console.log(" Server running on port 3000");
    });
  })
  .catch((err) => {
    console.error(" DB Error:", err);
  });