// Import Express framework
const express = require("express");

// Create application
const app = express();

// Enable JSON support
app.use(express.json());

// Restaurant details
const restaurants = [
  { id: 1, name: "Spice Route", city: "Bengaluru" },
  { id: 2, name: "Pizza Corner", city: "Mysuru" }
];

// Get all restaurants
app.get("/restaurants", (req, res) => {
  res.json(restaurants);
});

// Check server health
app.get("/health", (req, res) => {
  res.send("OK");
});

// Start server
app.listen(3000, () => {
  console.log("FoodDash on port 3000");
});