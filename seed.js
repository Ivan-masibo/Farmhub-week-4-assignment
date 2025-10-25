import mongoose from "mongoose";
import dotenv from "dotenv";
import Farmer from "./models/Farmer.js";
import Product from "./models/Product.js";
import Crop from "./models/Crop.js";
import Livestock from "./models/Livestock.js";
import Order from "./models/Order.js";
import MarketPrice from "./models/MarketPrice.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/farmhub";

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(" MongoDB connected for seeding...");

    // Clear old data
    await Promise.all([
      Farmer.deleteMany(),
      Product.deleteMany(),
      Crop.deleteMany(),
      Livestock.deleteMany(),
      Order.deleteMany(),
      MarketPrice.deleteMany(),
    ]);
    console.log("🧹 Old data cleared...");

    // Farmers
    const farmers = await Farmer.insertMany([
      {
        full_name: "John Doe",
        gender: "Male",
        contact: "0712345678",
        location: "Nakuru",
      },
      {
        full_name: "Jane Wambui",
        gender: "Female",
        contact: "0722123456",
        location: "Embu",
      },
      {
        full_name: "Peter Kamau",
        gender: "Male",
        contact: "0799123456",
        location: "Murang’a",
      },
    ]);

    // Products
    const products = await Product.insertMany([
      { name: "Organic Fertilizer", category: "Fertilizer", price: 2500 },
      { name: "Hybrid Maize Seeds", category: "Seeds", price: 1800 },
      { name: "Irrigation Pump", category: "Equipment", price: 12000 },
      { name: "Pesticide A", category: "Pesticide", price: 800 },
      { name: "Drip Kit", category: "Irrigation", price: 3000 },
    ]);

    // Crops
    const crops = await Crop.insertMany([
      {
        name: "Maize",
        variety: "Hybrid 614",
        season: "Long rains",
        farmer: farmers[0],
        quantity: 1000,
        price_per_kg: 35,
        location: "Nakuru",
      },
      {
        name: "Beans",
        variety: "Rosecoco",
        season: "Short rains",
        farmer: farmers[1],
        quantity: 800,
        price_per_kg: 90,
        location: "Embu",
      },
      {
        name: "Tomatoes",
        variety: "Kilele F1",
        season: "Dry season",
        farmer: farmers[2],
        quantity: 500,
        price_per_kg: 50,
        location: "Murang’a",
      },
    ]);

    // Livestock
    const livestock = await Livestock.insertMany([
      {
        type: "Cattle",
        breed: "Friesian",
        farmer: farmers[0],
        quantity: 15,
        price_per_animal: 85000,
        location: "Nakuru",
      },
      {
        type: "Goats",
        breed: "Galla",
        farmer: farmers[1],
        quantity: 25,
        price_per_animal: 12000,
        location: "Embu",
      },
      {
        type: "Poultry",
        breed: "Kienyeji",
        farmer: farmers[2],
        quantity: 200,
        price_per_animal: 800,
        location: "Murang’a",
      },
      {
        type: "Sheep",
        breed: "Dorper",
        farmer: farmers[0],
        quantity: 30,
        price_per_animal: 15000,
        location: "Nakuru",
      },
    ]);

    // Market Prices
    const marketPrices = await MarketPrice.insertMany([
      { item: "Maize", price_per_kg: 38, location: "Nakuru" },
      { item: "Beans", price_per_kg: 95, location: "Embu" },
      { item: "Tomatoes", price_per_kg: 55, location: "Murang’a" },
      { item: "Cattle", price_per_animal: 87000, location: "Nakuru" },
      { item: "Goats", price_per_animal: 13000, location: "Embu" },
      { item: "Poultry", price_per_animal: 900, location: "Murang’a" },
    ]);

    // Orders
    const orders = await Order.insertMany([
      {
        farmer: farmers[0],
        product: products[2], // Irrigation Pump
        quantity: 1,
        total_price: 12000,
        status: "Delivered",
      },
      {
        farmer: farmers[1],
        product: products[1], // Hybrid Maize Seeds
        quantity: 5,
        total_price: 9000,
        status: "Pending",
      },
      {
        farmer: farmers[2],
        product: products[0], // Organic Fertilizer
        quantity: 2,
        total_price: 5000,
        status: "Delivered",
      },
      {
        farmer: farmers[0],
        product: products[4], // Drip Kit
        quantity: 3,
        total_price: 9000,
        status: "Shipped",
      },
    ]);

    console.log(" Farmers added:", farmers.length);
    console.log(" Products added:", products.length);
    console.log(" Crops added:", crops.length);
    console.log(" Livestock added:", livestock.length);
    console.log(" Market prices added:", marketPrices.length);
    console.log(" Orders added:", orders.length);
    console.log(" Seeding completed successfully!");

    mongoose.connection.close();
  } catch (err) {
    console.error(" Seeding error:", err);
    process.exit(1);
  }
};

seedData();
