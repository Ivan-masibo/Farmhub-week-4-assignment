
// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection (for MongoDB Compass or Atlas)
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/farmhub";

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });

// Default route
app.get("/", (req, res) => {
  res.send("Welcome to FarmHub API!");
});

// Example Product Routes (you can modify these)
import { getProducts, createProduct } from "./controllers/productController.js";
import { getFarmers, createFarmer } from "./controllers/farmerController.js";

// Product endpoints
app.get("/products", getProducts);
app.post("/products", createProduct);

// Farmer endpoints
app.get("/farmers", getFarmers);
app.post("/farmers", createFarmer);

// Start the server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("SIGINT received — closing MongoDB connection and server...");
  await mongoose.disconnect();
  server.close(() => process.exit(0));
});
