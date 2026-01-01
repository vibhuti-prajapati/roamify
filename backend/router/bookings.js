import express from 'express';
import { createBooking, cancelBooking, updateBooking,getAllBookings, getBooking } from '../controllers/bookingController.js';
import { verifyToken } from '../utils/verifyToken.js';
import { verifyAdmin } from '../utils/verifyToken.js'

const bookingRoute = express.Router();

bookingRoute.post('/createbooking', createBooking);

bookingRoute.delete('/cancelbooking/:id',cancelBooking);

bookingRoute.put('/updateBooking/:id', updateBooking);

bookingRoute.get('/:userId', getBooking);

bookingRoute.get('/',verifyAdmin, getAllBookings);

export default bookingRoute; 
