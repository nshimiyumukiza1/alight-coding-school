import User from "../models/user.model.js";

export const getUsersService = async () => {
  const users = await User.find({});
  return users;
}

