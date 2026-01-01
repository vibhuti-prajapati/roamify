import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required:true,
    },
    tourId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tour',
      required: true
    },
    userEmail: {
      type: String,
      required: true,
    },
    tourName: {
        type: String,
        required:true,
    },
    fullName: {
      type: String,
      required: true,
    },
    groupSize: {
      type: Number,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    bookingDate: {
      type: Date,
      required: true,
      default: Date.now
    },
    bookAt: {
      type: Date,
      required: true,
    },
    
  },
  { timestamps: true }
);

bookingSchema.index({userId:1, tourId:1});
export default mongoose.model("Booking", bookingSchema);