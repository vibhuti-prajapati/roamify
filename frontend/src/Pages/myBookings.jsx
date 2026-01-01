import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Subtitle from '../Shared/Subtitle'
import { BASE_URL } from "../utils/config";
import { Button, Alert } from "reactstrap"; 
import "../styles/MyBookings.css";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const [confirmId, setConfirmId] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);
  const [editId, setEditId] = useState(null);
  const { dispatch } = useContext(AuthContext);
  const [updatedBooking, setUpdatedBooking] = useState({ bookAt: "", groupSize: "" });
  const [isDeleteSuccessful, setIsDeleteSuccessful] = useState(false); 
  // for alerts
  const [isUpdateSuccessful, setIsUpdateSuccessful] = useState(false);
  const [isUpdateFailed, setIsUpdateFailed] = useState(false);
  const currentDate = new Date().toISOString().split("T")[0]; 
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user || !user.id) {
        console.error("User ID not found");
        return;
      }
      try {
        const response = await fetch(`${BASE_URL}/bookings/${user.id}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch bookings");
        }

        const data = await response.json();
        setBookings(data.bookings);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching bookings:", err);
      }
    };

    if (user) {
      fetchBookings();
    }
  }, [user]);

  const handleCancelBooking = async (bookingId) => {
    try {
      const response = await fetch(`${BASE_URL}/bookings/cancelBooking/${bookingId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to cancel booking");
      }

      setBookings((prev) => prev.filter((booking) => booking._id !== bookingId));
      setConfirmId(null);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const handleUpdateBooking = async (bookingId) => {
    try {
      const response = await fetch(`${BASE_URL}/bookings/updateBooking/${bookingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          ...updatedBooking,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update booking");
      }

      setBookings((prev) =>
        prev.map((booking) =>
          booking._id === bookingId
            ? { ...booking, ...updatedBooking }
            : booking
        )
      );

      setIsUpdateSuccessful(true); 
      setEditId(null);
      setTimeout(() => setIsUpdateSuccessful(false), 3000); 
    } catch (err) {
      console.error(err);
      setIsUpdateFailed(true);
      setTimeout(() => setIsUpdateFailed(false), 3000);
    }
  };

  const handleEditChange = (e) => {
    setUpdatedBooking({ ...updatedBooking, [e.target.name]: e.target.value });
  }; 

  const handleAccountDeletion = async () => {
    try {
      const token = user.token;

      const response = await fetch(`${BASE_URL}/users/${user.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to delete account");

      dispatch({ type: "LOGOUT" });
      setIsDeleteSuccessful(true);
      setTimeout(() => navigate("/"), 1000); 
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mybookings">
      {/* <Subtitle subtitle="User Profile" />
      <div className="profile__details">
      {error && <Alert color="danger">Error: {error}</Alert>}
      {isDeleteSuccessful && <Alert color="success">Account deleted successfully!</Alert>}
        <h4>Name: {user?.name}</h4>
        <p>Email: {user?.email}</p>

        <Button color="danger" onClick={handleAccountDeletion}>
        Delete Account
      </Button>
      </div> */}

      <Subtitle subtitle={"My Bookings"}/>
      {error && <div className="error">Error: {error}</div>}
      {isUpdateSuccessful && <Alert color="success">Booking updated successfully!</Alert>}
      {isUpdateFailed && <Alert color="danger">Failed to update booking. Please try again.</Alert>}
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        bookings.map((booking) => (
          <div className="booking__item" key={booking._id}>
            <h5>{booking.tourName}</h5>
            <p>Group Size: {booking.groupSize}</p>
            <p>Booking Date: {new Date(booking.bookAt).toLocaleDateString()}</p>
            {confirmId === booking._id ? (
              <div className="confirmation">
                <p>Are you sure you want to cancel this booking?</p>
                <button
                  onClick={() => handleCancelBooking(booking._id)}
                  className="confirm-button"
                >
                  Yes, Cancel
                </button>
                <button onClick={() => setConfirmId(null)}>No</button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmId(booking._id)}
                className="cancel-button"
              >
                Cancel Booking
              </button>
            )}

            {editId === booking._id ? (
              <div>
                <input
                  type="date"
                  name="bookAt"
                  value={updatedBooking.bookAt}
                  onChange={handleEditChange}
                  required
                  min={currentDate} 
                />
                <input
                  type="number"
                  name="groupSize"
                  min="1"
                  value={updatedBooking.groupSize}
                  onChange={handleEditChange}
                  required
                />
                <Button onClick={() => handleUpdateBooking(booking._id)}>Update Booking</Button>
                <Button onClick={() => setEditId(null)}>Cancel</Button>
              </div>
            ) : (
              <Button onClick={() => {
                setEditId(booking._id);
                setUpdatedBooking({ bookAt: booking.bookAt, groupSize: booking.groupSize });
              }}>
                Edit Booking
              </Button>
            )}
          </div>
        ))
      )}
      
    </div>
  );
};

export default MyBookings;
