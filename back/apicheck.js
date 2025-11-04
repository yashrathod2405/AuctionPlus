const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Sample data to represent the inventory
let inventory = [
  { id: 1, itemName: "Item A", quantity: 10, startingBid: 50.0 },
  { id: 2, itemName: "Item B", quantity: 5, startingBid: 30.0 },
  // Add more items as needed
];

app.use(bodyParser.json());

// Get all items in the inventory
app.get("/api/inventory", (req, res) => {
  res.json(inventory);
});

// Get a specific item by ID
app.get("/api/inventory/:id", (req, res) => {
  const itemId = parseInt(req.params.id);
  const item = inventory.find((item) => item.id === itemId);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.json(item);
});

// Add a new item to the inventory
app.post("/api/inventory", (req, res) => {
  const newItem = req.body;
  newItem.id = inventory.length + 1;
  inventory.push(newItem);
  res.status(201).json(newItem);
});

// Update an item in the inventory
app.put("/api/inventory/:id", (req, res) => {
  const itemId = parseInt(req.params.id);
  const updatedItem = req.body;
  const index = inventory.findIndex((item) => item.id === itemId);

  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  inventory[index] = { ...inventory[index], ...updatedItem };
  res.json(inventory[index]);
});

// Delete an item from the inventory
app.delete("/api/inventory/:id", (req, res) => {
  const itemId = parseInt(req.params.id);
  const index = inventory.findIndex((item) => item.id === itemId);

  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  const deletedItem = inventory.splice(index, 1);
  res.json(deletedItem[0]);
});

// Start the server
app.listen(PORT, () => {
  console.log(
    `Inventory Management API is running on http://localhost:${PORT}`
  );
});
