import User from "../models/user.model.js";
import bcrypt from "bcrypt";

export const createAdminAccount = async () => {
  try {
    const existingAdmin = await User.findOne({
      email: "admin@codingschool.com",
    });
    if (!existingAdmin) {
      const newAdmin = new User({
        firstName: "Admin",
        lastName: "User",
        email: "admin@codingschool.com",
        password: await bcrypt.hash("admin", 10),
        role: "admin",
      });
      await newAdmin.save();
      console.log("Admin account created successfully.");
    } else {
      console.log("Admin Already exists");
    }
  } catch (error) {
    console.error("Error creating admin account", error.message);
  }
};
