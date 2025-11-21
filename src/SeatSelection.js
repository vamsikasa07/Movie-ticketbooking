import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function SeatSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedMovie, userEmail } = location.state || {};

  const [seats, setSeats] = useState(Array(30).fill(false));
  const [bookedSeats, setBookedSeats] = useState([]);

  useEffect(() => {
    if (selectedMovie) {
      const movieName = selectedMovie.title || selectedMovie.name;
      axios
        .get(`http://localhost:8088/api/bookings/seats?movieName=${movieName}`)
        .then((res) => setBookedSeats(res.data))
        .catch((err) => console.log(err));
    }
  }, [selectedMovie]);

  const toggleSeat = (index) => {
    if (bookedSeats.includes(index + 1)) return;
    const newSeats = [...seats];
    newSeats[index] = !newSeats[index];
    setSeats(newSeats);
  };

  const confirmSeats = () => {
    const selected = seats
      .map((s, i) => (s ? i + 1 : null))
      .filter((s) => s !== null);

    if (!selectedMovie || !userEmail) {
      alert("Movie or user information missing!");
      return;
    }

    const movieName = selectedMovie.title || selectedMovie.name;
    axios
      .post("http://localhost:8088/api/bookings/book", {
        movieName,
        seats: selected,
        userEmail,
      })
      .then(() => {
        navigate("/confirm", {
          state: { movie: selectedMovie, seats: selected, userEmail },
        });
      })
      .catch((err) => console.log(err));
  };

  if (!selectedMovie || !userEmail) {
    return (
      <p
        style={{
          textAlign: "center",
          marginTop: "50px",
          fontSize: "18px",
          color: "#ff4d4f",
        }}
      >
        ❌ Error: Movie or user not found. Please go back and select again.
      </p>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0f4f8, #dfe9f3)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <h2
        style={{
          fontSize: "32px",
          fontWeight: "600",
          marginBottom: "30px",
          color: "#333",
          textAlign: "center",
        }}
      >
        🎟 Select Seats for{" "}
        <span style={{ color: "#4a90e2" }}>
          {selectedMovie.title || selectedMovie.name}
        </span>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(50px, 1fr))",
          maxWidth: "400px",
          gap: "12px",
          justifyContent: "center",
          marginBottom: "25px",
        }}
      >
        {seats.map((s, i) => (
          <div
            key={i}
            onClick={() => toggleSeat(i)}
            style={{
              width: "50px",
              height: "50px",
              backgroundColor: bookedSeats.includes(i + 1)
                ? "#ff4d4f"
                : s
                ? "#4CAF50"
                : "#d9d9d9",
              borderRadius: "8px",
              textAlign: "center",
              lineHeight: "50px",
              fontWeight: "500",
              fontSize: "16px",
              color: "#fff",
              cursor: bookedSeats.includes(i + 1) ? "not-allowed" : "pointer",
              transition: "transform 0.2s, background-color 0.2s",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.15)",
            }}
            onMouseEnter={(e) => {
              if (!bookedSeats.includes(i + 1)) {
                e.currentTarget.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {i + 1}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          alignItems: "center",
        }}
      >
        <Legend color="#d9d9d9" label="Available" />
        <Legend color="#4CAF50" label="Selected" />
        <Legend color="#ff4d4f" label="Booked" />
      </div>

      <button
        onClick={confirmSeats}
        style={{
          backgroundColor: "#4a90e2",
          color: "white",
          padding: "12px 25px",
          fontSize: "18px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "background-color 0.3s, transform 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#357ABD")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4a90e2")}
      >
        ✅ Confirm Seats
      </button>
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div
        style={{
          width: "20px",
          height: "20px",
          backgroundColor: color,
          borderRadius: "4px",
        }}
      ></div>
      <span style={{ color: "#333", fontSize: "14px" }}>{label}</span>
    </div>
  );
}

export default SeatSelection;

// import React, { useState, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import axios from "axios";

// function SeatSelection() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { selectedMovie, userEmail } = location.state || {};

//   const [seats, setSeats] = useState(Array(30).fill(false));
//   const [bookedSeats, setBookedSeats] = useState([]);

//   useEffect(() => {
//     if (selectedMovie) {
//       const movieName = selectedMovie.title || selectedMovie.name;
//       axios
//         .get(`http://localhost:8088/api/bookings/seats?movieName=${movieName}`)
//         .then((res) => setBookedSeats(res.data))
//         .catch((err) => console.log(err));
//     }
//   }, [selectedMovie]);

//   const toggleSeat = (index) => {
//     if (bookedSeats.includes(index + 1)) return;
//     const newSeats = [...seats];
//     newSeats[index] = !newSeats[index];
//     setSeats(newSeats);
//   };

//   const confirmSeats = () => {
//     const selected = seats
//       .map((s, i) => (s ? i + 1 : null))
//       .filter((s) => s !== null);

//     if (!selectedMovie || !userEmail) {
//       alert("Movie or user information missing!");
//       return;
//     }

//     if (selected.length === 0) {
//       alert("Please select at least one seat!");
//       return;
//     }

//     // 🧭 Redirect to payment page
//     navigate("/payment", {
//       state: { selectedMovie, selectedSeats: selected, userEmail },
//     });
//   };

//   if (!selectedMovie || !userEmail) {
//     return (
//       <p
//         style={{
//           textAlign: "center",
//           marginTop: "50px",
//           fontSize: "18px",
//           color: "#ff4d4f",
//         }}
//       >
//         ❌ Error: Movie or user not found. Please go back and select again.
//       </p>
//     );
//   }

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #f0f4f8, #dfe9f3)",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         padding: "40px 20px",
//       }}
//     >
//       <h2
//         style={{
//           fontSize: "32px",
//           fontWeight: "600",
//           marginBottom: "30px",
//           color: "#333",
//           textAlign: "center",
//         }}
//       >
//         🎟 Select Seats for{" "}
//         <span style={{ color: "#4a90e2" }}>
//           {selectedMovie.title || selectedMovie.name}
//         </span>
//       </h2>

//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(50px, 1fr))",
//           maxWidth: "400px",
//           gap: "12px",
//           justifyContent: "center",
//           marginBottom: "25px",
//         }}
//       >
//         {seats.map((s, i) => (
//           <div
//             key={i}
//             onClick={() => toggleSeat(i)}
//             style={{
//               width: "50px",
//               height: "50px",
//               backgroundColor: bookedSeats.includes(i + 1)
//                 ? "#ff4d4f"
//                 : s
//                 ? "#4CAF50"
//                 : "#d9d9d9",
//               borderRadius: "8px",
//               textAlign: "center",
//               lineHeight: "50px",
//               fontWeight: "500",
//               fontSize: "16px",
//               color: "#fff",
//               cursor: bookedSeats.includes(i + 1) ? "not-allowed" : "pointer",
//               transition: "transform 0.2s, background-color 0.2s",
//               boxShadow: "0 2px 5px rgba(0, 0, 0, 0.15)",
//             }}
//             onMouseEnter={(e) => {
//               if (!bookedSeats.includes(i + 1)) {
//                 e.currentTarget.style.transform = "scale(1.05)";
//               }
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "scale(1)";
//             }}
//           >
//             {i + 1}
//           </div>
//         ))}
//       </div>

//       {/* Legend */}
//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           marginBottom: "30px",
//           alignItems: "center",
//         }}
//       >
//         <Legend color="#d9d9d9" label="Available" />
//         <Legend color="#4CAF50" label="Selected" />
//         <Legend color="#ff4d4f" label="Booked" />
//       </div>

//       <button
//         onClick={confirmSeats}
//         style={{
//           backgroundColor: "#4a90e2",
//           color: "white",
//           padding: "12px 25px",
//           fontSize: "18px",
//           border: "none",
//           borderRadius: "8px",
//           cursor: "pointer",
//           transition: "background-color 0.3s, transform 0.2s",
//         }}
//         onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#357ABD")}
//         onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4a90e2")}
//       >
//         ✅ Confirm Seats
//       </button>
//     </div>
//   );
// }

// function Legend({ color, label }) {
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//       <div
//         style={{
//           width: "20px",
//           height: "20px",
//           backgroundColor: color,
//           borderRadius: "4px",
//         }}
//       ></div>
//       <span style={{ color: "#333", fontSize: "14px" }}>{label}</span>
//     </div>
//   );
// }

// export default SeatSelection;
