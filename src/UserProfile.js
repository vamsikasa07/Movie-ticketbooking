import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function UserProfile() {
  const location = useLocation();
  const userEmail = location.state?.userEmail;
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:8088/api/bookings?email=${userEmail}`
      );
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      toast.error("❌ Failed to fetch bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (bookingId, movieName, seats) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    try {
      // 1️⃣ Delete or update booking in DB
      await axios.delete(`http://localhost:8088/api/bookings/${bookingId}`);

      // 2️⃣ (Optional) Release seats (uncomment if needed)
      // await axios.post(`http://localhost:8088/api/bookings/seats/release`, {
      //   movieName,
      //   seats,
      // });

      // 3️⃣ Update UI by removing the canceled booking
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));

      // 4️⃣ Show toast messages
      toast.success("✅ Booking cancelled successfully!");
      toast.info("💰 Your refund will be credited within 2 days.");
    } catch (err) {
      console.error("Error cancelling booking:", err);
      toast.error("❌ Failed to cancel booking. Please try again.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0f4f8, #e0f7fa)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          width: "100%",
          maxWidth: "600px",
        }}
      >
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "600",
            color: "#333",
            marginBottom: "15px",
            textAlign: "center",
          }}
        >
          👤 My Profile
        </h2>
        <p
          style={{
            textAlign: "center",
            fontSize: "18px",
            marginBottom: "25px",
            color: "#555",
          }}
        >
          Email:{" "}
          <span style={{ color: "#4a90e2", fontWeight: "500" }}>{userEmail}</span>
        </p>

        <div style={{ textAlign: "center" }}>
          <button
            onClick={fetchBookings}
            style={{
              backgroundColor: "#4a90e2",
              color: "white",
              padding: "12px 25px",
              fontSize: "16px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#357ABD")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#4a90e2")
            }
          >
            📅 Show My Bookings
          </button>
        </div>

        {loading && (
          <p
            style={{
              marginTop: "20px",
              textAlign: "center",
              fontSize: "16px",
              color: "#777",
            }}
          >
            ⏳ Loading bookings...
          </p>
        )}

        {bookings.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h3
              style={{
                fontSize: "22px",
                color: "#333",
                marginBottom: "15px",
                textAlign: "center",
              }}
            >
              📝 My Bookings
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  style={{
                    backgroundColor: "#f9f9f9",
                    border: "1px solid #e0e0e0",
                    borderRadius: "8px",
                    padding: "15px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.05)",
                  }}
                >
                  <div>
                    <p style={{ fontSize: "16px", color: "#333", marginBottom: "5px" }}>
                      🎬 <strong>Movie:</strong> {booking.movieName}
                    </p>
                    <p style={{ fontSize: "16px", color: "#333" }}>
                      💺 <strong>Seats:</strong> {booking.seats.join(", ")}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      cancelBooking(booking.id, booking.movieName, booking.seats)
                    }
                    style={{
                      backgroundColor: "#FF4D4F",
                      color: "white",
                      padding: "8px 15px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "14px",
                      fontWeight: "500",
                      transition: "0.3s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#D9363E")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "#FF4D4F")
                    }
                  >
                    ❌ Cancel
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && bookings.length === 0 && (
          <p
            style={{
              marginTop: "25px",
              textAlign: "center",
              color: "#777",
              fontSize: "16px",
            }}
          >
            No bookings found yet.
          </p>
        )}
      </div>

      {/* 🛎️ Toast Container for notifications */}
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default UserProfile;
