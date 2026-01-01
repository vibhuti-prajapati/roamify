// userController.js
import sendEmail from '../utils/emailService.js'; 
import bcrypt from 'bcryptjs'; 
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import User from "../models/User.js";

// Register a new user
export const createUser  = async (req, res) => {
  const { name, email, password } = req.body;

  try {
      let user = await User.findOne({ email });
      if (user) {
          return res.status(400).json({ message: 'User already exists' });
      }
      user = new User({ name, email, password });

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);

      await user.save();
      await sendEmail({
        to: email,
        from: process.env.EMAIL_USER,
        subject: 'Welcome to Our Service',
        html: `<p>Hi ${name},</p><p>Welcome to Roamify!</p><p>Thank you for signing up!</p>`,
      });
    

      res.status(201).json({ msg: 'User registered successfully' });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
  }
}; 

// Login and get JWT token
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
      let user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: 'User does not exist' });
      }
  
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Incorrect password' });
      }


      // Send login email

      await sendEmail({
          to: email,
          from: process.env.EMAIL_USER,
          subject: 'Successful Login Notification',
          html: `<p>Hi ${user.name} welcome back,</p><p>You have successfully logged in.</p>`
      });

      const payload = { 
        user: { id: user.id,
        name: user.name,
        email: user.email,
      } };
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

      res.json({ 
        success: true,
        token,  
        user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },});
  } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
  }
};

// Send a password reset email
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
      const user = await User.findOne({ email });
      if (!user) {
          return res.status(400).json({ message: 'User does not exist' });
      }

      const resetToken = crypto.randomBytes(32).toString('hex');
      const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

      user.resetToken = hashedToken;
      user.resetTokenExpiration = Date.now() + 3600000; // 1 hour
      await user.save();

      const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;

    const emailResult =  await sendEmail({
      to: email,
      from: process.env.EMAIL_USER,
      subject: 'Password Reset Request',
      html: `<p>You requested a password reset</p>
            <p>Click <a href="${resetUrl}">here</a> to reset your password.</p>`,
    });

    if (!emailResult.success) {
      return res.status(500).json({ message: `no internet available ` });
    }
    res.status(200).json({ message: 'Password reset email sent' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
  };
     
// Reset user password
export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  try {
      const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
      const user = await User.findOne({
          resetToken: hashedToken,
          resetTokenExpiration: { $gt: Date.now() }
      });

      if (!user) {
          return res.status(400).json({ msg: 'Token is invalid or has expired' });
      }

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
      user.resetToken = undefined;
      user.resetTokenExpiration = undefined;

      await user.save();
      res.status(200).json({ message: 'Password has been reset successfully' });
  } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
  }
};


// Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to get users" });
  }
};

// Get a single user by ID
export const getUserById = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      data: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to get user" });
  }
};

// Update a user
export const updateUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to update user" });
  }
};

export const deleteUserAccount = async (req, res) => {
  const userId = req.user.id; 

  try {
    // Check if the user exists
    const user = await User.findById(userId);
    if (req.user._id.toString() !== id) {
      return res.status(403).json({ message: "You are not authorized to delete this account" });
    }  

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Delete the user account
    await User.findByIdAndDelete(userId);
    res.status(200).json({
      success: true,
      message: "Your account has been deleted successfully.",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to delete your account. Please try again later.",
    });
  }
};


export default {
  createUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUserAccount,
};
