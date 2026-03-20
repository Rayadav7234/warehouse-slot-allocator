const Product = require("../models/product");

const addProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

module.exports = addProduct;