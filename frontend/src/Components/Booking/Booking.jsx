import React, { useState, useContext, useEffect } from "react";
import "./Booking.css";
import { Form, FormGroup, ListGroup, Button, ListGroupItem, Alert } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext"; 
import { BASE_URL } from "../../utils/config";

const Booking = ({ tour, avgRating, totalRating, reviews }) => {
  const { price, title } = tour;
  const { user, isLoading } = useContext(AuthContext); 

  const navigate = useNavigate();

  const [booking, setBooking] = useState({
    fullName: user?.name || "",
    phone: "",
    bookAt: "",
    groupSize: "",
  });

  const [isBookingSuccessful, setIsBookingSuccessful] = useState(false);
  const [isBookingFailed, setIsBookingFailed] = useState(false);
  const [isLoginAlertVisible, setIsLoginAlertVisible] = useState(false);
  const [isInvalidDate, setIsInvalidDate] = useState(false); 
  const [isInvalidGroupSize, setIsInvalidGroupSize] = useState(false); 
  const currentDate = new Date().toISOString().split("T")[0]; 

  const handleChange = (e) => {
    setBooking({ ...booking, [e.target.id]: e.target.value });
  };

  const handleClick = async (e) => {
    e.preventDefault();
  
    // Validation: Check if the user is logged in
    if (!user) {
      setIsLoginAlertVisible(true);
      return;
    }
  
    // Validation: Check if the booking date is in the past
    if (booking.bookAt < currentDate) {
      setIsInvalidDate(true);
      return;
    }
  
    // Validation: Check if group size is valid (greater than 0)
    if (parseInt(booking.groupSize) <= 0) {
      setIsInvalidGroupSize(true);
      return;
    }
  
    try {
      // Send the booking data 
      const response = await fetch(`${BASE_URL}/bookings/createbooking`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          userId: user.id,
          tourId: tour._id,
          userEmail: user.email,
          tourName: title,
          ...booking, // Includes bookAt as the user selected
        }),
      });
  
      const data = await response.json();
      if (response.ok) {
        setIsBookingSuccessful(true);
        setTimeout(() => navigate("/thank-you"), 2000);
      } else {
        setIsBookingFailed(true);
      }
    } catch (error) {
      console.error("Booking failed:", error);
      setIsBookingFailed(true);
    }
  };
  

  const taxes = (0.05 * price * (booking.groupSize || 1)).toFixed(2);
  const total = (price * (booking.groupSize || 1) * 1.05).toFixed(2);

  return (
    <div className="booking">
      {isBookingSuccessful && <Alert color="success">Booking Successful</Alert>}
      {isBookingFailed && <Alert color="danger">Failed to book. Please try again.</Alert>}
      {isLoginAlertVisible && <Alert color="warning">Please login to proceed with the booking.</Alert>}
      {isInvalidDate && <Alert color="danger">The chosen date is in the past. Please select a valid date.</Alert>}
      {isInvalidGroupSize && <Alert color="danger">Group size must be at least 1 person.</Alert>}

      <div className="booking__top d-flex align-items-center justify-content-between">
        <h3>
          ₹{price} <span>/Per Person</span>
        </h3>
        <span className="tour__rating d-flex align-items-center gap-1">
          <i className="ri-star-fill"></i>
          {avgRating === 0 ? null : avgRating}
          {totalRating === 0 ? <span>Not Rated</span> : <span>({reviews.length || 0})</span>}
        </span>
      </div>

      <div className="booking__form">
        <h5>Information</h5>
        <Form className="booking__info-form" onSubmit={handleClick}>
          <FormGroup>
            <input
              type="text"
              placeholder="Full Name"
              id="fullName"
              required
              onChange={handleChange}
              value={booking.fullName}
            />
          </FormGroup>
          <FormGroup>
            <input
              type="number"
              placeholder="Phone"
              id="phone"
              required
              onChange={handleChange}
              value={booking.phone}
            />
          </FormGroup>
          <FormGroup className="d-flex align-items-center gap-3">
            <input
              type="date"
              placeholder="Date"
              id="bookAt"
              required
              onChange={handleChange}
              value={booking.bookAt}
              min={currentDate} 
            />
            <input
              type="number"
              placeholder="Group Size"
              id="groupSize"
              required
              onChange={handleChange}
              value={booking.groupSize}
              min="1"
            />
          </FormGroup>
        </Form>
      </div>

      <div className="booking__bottom">
        <ListGroup>
          <ListGroupItem className="border-0 px-0">
            <h5 className="d-flex align-items-center gap-1">
              ₹{price} <i className="ri-close-line"></i> {booking.groupSize || 1} Person
            </h5>
            <span>₹{price * (booking.groupSize || 1)}</span>
          </ListGroupItem>
          <ListGroupItem className="border-0 px-0">
            <h5>Taxes</h5>
            <span>₹{taxes}</span>
          </ListGroupItem>

          <ListGroupItem className="border-0 px-0 total">
            <h5>Total</h5>
            <span>₹{total}</span>
          </ListGroupItem>
        </ListGroup>

<div
  onClick={(e) => {
    if (!user) {
      setIsLoginAlertVisible(true); 
    }
  }}
>
  <Button
    className={`btn primary__btn w-100 mt-4 ${!user ? "disabled" : ""}`} 
    onClick={handleClick}
    disabled={false} 
  >
    {user ? "Book Now" : "Login to Book"}
  </Button>
</div>
      </div>
    </div>
  );
};

export default Booking;
