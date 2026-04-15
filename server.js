const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let cart = [];

// Home route
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// Add to cart
app.post("/add-to-cart", (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({
      error: "Name and price are required"
    });
  }

  cart.push({ name, price });

  res.json({
    message: "Item added to cart",
    cart
  });
});

// View cart
app.get("/cart", (req, res) => {
  res.json(cart);
});

// Delete item
app.delete("/cart/:index", (req, res) => {
  const index = req.params.index;

  if (index >= cart.length) {
    return res.status(404).json({ error: "Item not found" });
  }

  cart.splice(index, 1);

  res.json({
    message: "Item removed",
    cart
  });
});

// Clear cart
app.delete("/clear-cart", (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared" });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});