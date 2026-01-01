import Booking from "../models/Booking.js";
import mongoose from 'mongoose';
import User from "../models/User.js";
import Tour from "../models/Tour.js";
import sendEmail from '../utils/emailService.js'; 

// Create a new booking
export const createBooking = async (req, res) => {
  try {
    const { userId, tourId, fullName, tourName, phone, groupSize, bookAt } = req.body;

    // Validate user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }

    // Validate tour
    const tour = await Tour.findById(tourId);
    if (!tour) {
      return res.status(400).json({ error: "Tour not found" });
    }

    const newBooking = new Booking({
      userId,
      tourId,
      userEmail: user.email,
      tourName,
      fullName,
      phone,
      groupSize,
      bookAt,
      bookingDate: new Date(),
    });
    await newBooking.save();

    // Send confirmation email
    const emailOptions = {
      to: user.email,
      from: process.env.EMAIL_USER,
      subject: "Tour Booking Confirmation",
      html: `
        <p>Dear ${fullName},</p>
        <p>Your booking for the tour <b>${tour.name}</b> is confirmed!</p>
        <p>Booking Details:</p>
        <ul>
          <li>Tour: ${tour.name}</li>
          <li>Group Size: ${groupSize}</li>
          <li>Date: ${bookAt}</li>
        </ul>
        <p>Thank you for booking with us!</p>
      `,
    };
    await sendEmail(emailOptions);

    res.status(201).json({ message: "Booking created successfully", newBooking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create booking" });
  }
};

// Cancel booking
export const cancelBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return res.status(400).json({ error: "Invalid Booking ID format" });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    await Booking.findByIdAndDelete(bookingId);

    const user = await User.findById(booking.userId);
    if (user) {
      const emailOptions = {
        to: user.email,
        from: process.env.EMAIL_USER,
        subject: "Tour Cancellation Confirmation",
        html: `<p>Your booking for tour ID: ${booking.tourId} has been canceled.</p>`,
      };
      await sendEmail(emailOptions);
    }

    res.status(200).json({ message: "Booking canceled successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to cancel booking" });
  }
};

// Update booking by ID
export const updateBooking = async (req, res) => {
  const bookingId = req.params.id;
  const { bookAt, groupSize } = req.body;

  try {
    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return res.status(400).json({ error: "Invalid Booking ID format" });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    booking.bookAt = bookAt;
    booking.groupSize = groupSize;
    await booking.save();

    const user = await User.findById(booking.userId);
    if (user) {
      const emailOptions = {
        to: user.email,
        from: process.env.EMAIL_USER,
        subject: "Booking Update Confirmation",
        html: `
          <p>Your booking has been updated successfully!</p>
          <p>Updated Booking Details:</p>
          <ul>
            <li>Group Size: ${groupSize}</li>
            <li>New Date: ${bookAt}</li>
          </ul>
        `,
      };
      await sendEmail(emailOptions);
    }

    res.status(200).json({ message: "Booking updated successfully", booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update booking" });
  }
};

// Get specific booking by user ID
export const getBooking = async (req, res) => {
  const userId = req.params.userId;

  try {
    const bookings = await Booking.find({ userId });
    if (!bookings) {
      return res.status(404).json({ success: false, message: "Booking not found for this user" });
    }
    res.status(200).json({ success: true, message: "Booking retrieved successfully", bookings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to get booking" });
  }
};

// Get all bookings (admin)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("userId tourId");
    res.status(200).json({ success: true, message: "Bookings retrieved successfully", data: bookings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to get bookings" });
  }
};

export default { createBooking, cancelBooking, updateBooking, getBooking, getAllBookings };
