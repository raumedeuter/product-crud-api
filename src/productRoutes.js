const express = require("express");
const validateProduct = require("./validateProduct");

const router = express.Router();

// In-memory storage: data resets whenever the server restarts
const products = [];
let nextId = 1;

// Find the product for any route with :id, or respond with 404
router.param("id", (req, res, next, id) => {
  const product = products.find((p) => p.id === Number(id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  req.product = product;
  next();
});

// Create a product
router.post("/", (req, res) => {
  const { errors, data } = validateProduct(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const product = { id: nextId++, description: "", quantity: 0, ...data };
  products.push(product);
  res.status(201).json(product);
});

// Get all products
router.get("/", (req, res) => {
  res.json(products);
});

// Get a product by ID
router.get("/:id", (req, res) => {
  res.json(req.product);
});

// Update a product (only the fields that are sent are changed)
router.put("/:id", (req, res) => {
  const { errors, data } = validateProduct(req.body, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  Object.assign(req.product, data);
  res.json(req.product);
});

// Delete a product
router.delete("/:id", (req, res) => {
  products.splice(products.indexOf(req.product), 1);
  res.json({ message: "Product deleted", product: req.product });
});

module.exports = router;
