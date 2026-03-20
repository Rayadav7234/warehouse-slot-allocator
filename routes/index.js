const express = require("express");
const router = express.Router();

const generateSlots = require("../controllers/generateSlots");
const allocateProduct = require("../controllers/allocate");
const deallocateProduct = require("../controllers/deallocate");
const addProduct = require("../controllers/product");
router.post("/product", addProduct);

/* Setup Warehouse */
router.post("/setup", async (req, res) => {
  const { aisles, racks, shelves } = req.body;

  try {
    await generateSlots(aisles, racks, shelves);
    res.send("Warehouse configured");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

/* Allocate Product */
router.post("/allocate", async (req, res) => {
  try {
    const result = await allocateProduct(req.body.productId);
    res.json(result);
  } catch (e) {
    res.status(400).send(e.message);
  }
});

/* Deallocate */
router.post("/deallocate", async (req, res) => {
  try {
    await deallocateProduct(req.body.productId);
    res.send("Deallocated");
  } catch (e) {
    res.status(400).send(e.message);
  }
});

const Allocation = require("../models/Allocation");

router.get("/allocations", async (req, res) => {
  const data = await Allocation.findAll();
  res.json(data);
});

module.exports = router;