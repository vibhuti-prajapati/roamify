import express from "express";
import {
  createUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUserAccount,
  forgotPassword,
  resetPassword
} from "../controllers/userController.js";
import { verifyAdmin, verifyUser } from "../utils/verifyToken.js";

const userRoute = express.Router();

// Public routes
userRoute.post("/register", createUser);              // User registration
userRoute.post("/login", loginUser);                // User login
userRoute.post("/forgot-password", forgotPassword); // Password reset request
userRoute.post("/reset-password/:token", resetPassword); // Reset password with token

// Admin routes
userRoute.get("/", verifyAdmin, getAllUsers);       // Get all users (Admin only)

// Protected routes (User must be authenticated)
userRoute.get("/:id", verifyUser, getUserById);     // Get a single user by ID
userRoute.put("/:id", verifyUser, updateUser);      // Update user
userRoute.delete("/:id", verifyUser, deleteUserAccount);   // Delete user

export default userRoute;
