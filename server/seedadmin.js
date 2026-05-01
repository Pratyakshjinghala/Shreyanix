import dotenv from "dotenv";
import mongoose from "mongoose";
import Admin from "./models/Admin.model.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected for seeding");

    const existingAdmin = await Admin.findOne({
      email: "admin@shreyanix.com",
    });

    if (existingAdmin) {
      console.log("⚠️ Admin already exists");
      process.exit();
    }

    await Admin.create({
      email: "cpratyaksh864@gmail.com",
      password: "Admin@123",
    });

    console.log("✅ Admin seeded successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Admin seeding failed");
    console.error(error);
    process.exit(1);
  }
};

seedAdmin();
