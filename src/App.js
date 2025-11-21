import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Auth from "./Auth";
import MovieSelection from "./MovieSelection";
import SeatSelection from "./SeatSelection";
import BookingConfirmation from "./BookingConfirmation";
import AdminDash from "./AdminDash";
import UserProfile from "./UserProfile";
import PaymentComponent from "./PaymentComponent";

   // ✅ ADD THIS
import AdminLogin from "./AdminLogin";    // ✅ ADD THIS

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  return (
    <Router>
      <Routes>
  <Route path="/" element={<Auth />} />
  <Route path="/movies" element={<MovieSelection setSelectedMovie={setSelectedMovie} />} />
  <Route path="/seats" element={<SeatSelection selectedMovie={selectedMovie} setSelectedSeats={setSelectedSeats} />} />
  <Route path="/confirm" element={<BookingConfirmation selectedMovie={selectedMovie} selectedSeats={selectedSeats} />} />
  <Route path="/admin-dashboard" element={<AdminDash />} />
  <Route path="/admin-login" element={<AdminLogin />} />
  <Route path="/profile" element={<UserProfile />} /> {/* FIXED */}
  <Route path="/seat-selection" element={<SeatSelection />} />
<Route path="/payment" element={<PaymentComponent />} />
{/* <Route path="/confirm" element={<Confirmation />} /> */}

   </Routes>

    </Router>
  );
} 

export default App;
