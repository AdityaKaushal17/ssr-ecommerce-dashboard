// Script to create the default admin user
// Run with: npx ts-node scripts/createAdmin.ts

import mongoose from "mongoose";
import connectDB from "../lib/mongodb";
import Admin from "../models/Admin";
import bcrypt from "bcryptjs";

const DEFAULT_ADMIN = {
  email: "admin@dashboard.com",
  password: "admin123",
  name: "Admin User",
};

async function createAdmin() {
  try {
    await connectDB();
    console.log("Connected to MongoDB");

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: DEFAULT_ADMIN.email });
    
    if (existingAdmin) {
      console.log("Admin user already exists!");
      console.log(`Email: ${DEFAULT_ADMIN.email}`);
      console.log(`Password: ${DEFAULT_ADMIN.password}`);
      process.exit(0);
    }

    // Create admin user
    const admin = await Admin.create(DEFAULT_ADMIN);
    console.log("Admin user created successfully!");
    console.log(`Email: ${DEFAULT_ADMIN.email}`);
    console.log(`Password: ${DEFAULT_ADMIN.password}`);
    console.log(`Name: ${admin.name}`);
    
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin user:", error);
    process.exit(1);
  }
}

createAdmin();
