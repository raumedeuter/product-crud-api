const express = require("express");
const productRoutes = require("./productRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Product CRUD API is running" });
});

app.use("/products", productRoutes);

// No route matched
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler: Express needs all four arguments to recognise it
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body is not valid JSON" });
  }
  console.error(err);
  res.status(err.status || 500).json({ error: "Something went wrong" });
});

module.exports = app;
