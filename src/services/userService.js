import bcrypt from "bcrypt";
import * as userDao from "../dao/userDao.js";

export const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new Error("All fields are required");
  }

  const existing = await userDao.findUserByEmail(email);
  if (existing) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  return userDao.createUser({
    name,
    email,
    password: hashedPassword
  });
};

export const adminCreateUser = async ({ name, email, password, role }) => {
  const hashedPassword = await bcrypt.hash(password, 10);

  return userDao.createUser({
    name,
    email,
    password: hashedPassword,
    role
  });
};

export const listUsers = () => {
  return userDao.getAllUsers();
};

export const getUser = async (id) => {
  const user = await userDao.getUserById(id);
  if (!user) throw new Error("User not found");
  return user;
};
