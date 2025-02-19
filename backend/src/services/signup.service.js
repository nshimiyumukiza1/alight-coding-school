import User from "../models/user.model.js";
import bcrypt from "bcrypt";

export const createUserService = async (userData) => {
  const { firstName, lastName, email, password } = userData;
  const hashedpassword = await bcrypt.hash(password, 10);
  const createdUser = new User({
    firstName,
    lastName,
    email,
    password: hashedpassword,
  });
  const savedUser = await createdUser.save();
  return savedUser;
};
