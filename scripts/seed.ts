// Database seeding script
// Run with: npx ts-node scripts/seed.ts

import mongoose from "mongoose";
import connectDB from "../lib/mongodb";
import Product from "../models/Product";
import Order from "../models/Order";
import Admin from "../models/Admin";

const seedProducts = [
  {
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 99.99,
    stock: 45,
    category: "Electronics",
    status: "active" as const,
  },
  {
    name: "Smart Watch",
    description: "Feature-rich smartwatch with fitness tracking",
    price: 249.99,
    stock: 30,
    category: "Electronics",
    status: "active" as const,
  },
  {
    name: "Laptop Stand",
    description: "Ergonomic laptop stand for better posture",
    price: 39.99,
    stock: 0,
    category: "Accessories",
    status: "inactive" as const,
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB mechanical keyboard with cherry switches",
    price: 129.99,
    stock: 22,
    category: "Electronics",
    status: "active" as const,
  },
  {
    name: "USB-C Cable",
    description: "Fast charging USB-C cable",
    price: 19.99,
    stock: 150,
    category: "Accessories",
    status: "active" as const,
  },
  {
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse with long battery life",
    price: 49.99,
    stock: 67,
    category: "Accessories",
    status: "active" as const,
  },
];

const seedOrders = [
  {
    orderId: "ORD-001",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    productId: "1",
    productName: "Wireless Headphones",
    amount: 99.99,
    status: "delivered" as const,
  },
  {
    orderId: "ORD-002",
    customerName: "Jane Smith",
    customerEmail: "jane@example.com",
    productId: "2",
    productName: "Smart Watch",
    amount: 249.99,
    status: "shipped" as const,
  },
  {
    orderId: "ORD-003",
    customerName: "Bob Johnson",
    customerEmail: "bob@example.com",
    productId: "4",
    productName: "Mechanical Keyboard",
    amount: 129.99,
    status: "processing" as const,
  },
];

async function seed() {
  try {
    await connectDB();
    console.log("Connected to MongoDB");

    // Create default admin user if it doesn't exist
    const existingAdmin = await Admin.findOne({ email: "admin@dashboard.com" });
    if (!existingAdmin) {
      await Admin.create({
        email: "admin@dashboard.com",
        password: "admin123",
        name: "Admin User",
      });
      console.log("Created default admin user");
      console.log("Email: admin@dashboard.com");
      console.log("Password: admin123");
    } else {
      console.log("Admin user already exists");
    }

    // Clear existing data
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log("Cleared existing data");

    // Insert products
    const products = await Product.insertMany(seedProducts);
    console.log(`Inserted ${products.length} products`);

    // Insert orders (with actual product IDs)
    const ordersWithIds = seedOrders.map((order, index) => ({
      ...order,
      productId: products[index]?._id.toString() || order.productId,
    }));
    const orders = await Order.insertMany(ordersWithIds);
    console.log(`Inserted ${orders.length} orders`);

    console.log("Seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seed();
