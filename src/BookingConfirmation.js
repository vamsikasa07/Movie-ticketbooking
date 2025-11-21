// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// function BookingConfirmation() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { movie, seats } = location.state || {};

//   const handleConfirm = () => {
//     alert("🎉 Booking confirmed successfully!");
//     navigate("/"); // redirect to home or dashboard after confirmation
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #e0f7fa, #e1bee7)",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: "20px",
//       }}
//     >
//       <div
//         style={{
//           backgroundColor: "white",
//           padding: "40px",
//           borderRadius: "15px",
//           boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
//           maxWidth: "500px",
//           width: "100%",
//           textAlign: "center",
//         }}
//       >
//         <h2
//           style={{
//             fontSize: "30px",
//             fontWeight: "600",
//             color: "#333",
//             marginBottom: "25px",
//           }}
//         >
//           🎟 Booking Confirmation
//         </h2>

//         <div
//           style={{
//             textAlign: "left",
//             marginBottom: "30px",
//             fontSize: "18px",
//             lineHeight: "1.8",
//             color: "#444",
//           }}
//         >
//           <p>
//             <strong>🎬 Movie:</strong>{" "}
//             <span style={{ color: "#4a90e2" }}>
//               {movie?.title || movie?.name || "No movie selected"}
//             </span>
//           </p>
//           <p>
//             <strong>💺 Seats:</strong>{" "}
//             <span style={{ color: "#4CAF50" }}>
//               {seats?.join(", ") || "No seats selected"}
//             </span>
//           </p>
//         </div>

//         <button
//           onClick={handleConfirm}
//           style={{
//             backgroundColor: "#4a90e2",
//             color: "white",
//             padding: "14px 30px",
//             fontSize: "18px",
//             fontWeight: "500",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//             transition: "background-color 0.3s ease, transform 0.2s ease",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.backgroundColor = "#357ABD";
//             e.currentTarget.style.transform = "scale(1.05)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.backgroundColor = "#4a90e2";
//             e.currentTarget.style.transform = "scale(1)";
//           }}
//         >
//           ✅ Confirm Booking
//         </button>
//       </div>
//     </div>
//   );
// }

// export default BookingConfirmation;
// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// function BookingConfirmation() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { movie, seats } = location.state || {};

//   const handleConfirm = () => {
//     alert("🎉 Booking confirmed successfully!");
//     navigate("/payment", { state: { movie, seats } }); // redirect to PaymentComponent with data
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #e0f7fa, #e1bee7)",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: "20px",
//       }}
//     >
//       <div
//         style={{
//           backgroundColor: "white",
//           padding: "40px",
//           borderRadius: "15px",
//           boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
//           maxWidth: "500px",
//           width: "100%",
//           textAlign: "center",
//         }}
//       >
//         <h2
//           style={{
//             fontSize: "30px",
//             fontWeight: "600",
//             color: "#333",
//             marginBottom: "25px",
//           }}
//         >
//           🎟 Booking Confirmation
//         </h2>

//         <div
//           style={{
//             textAlign: "left",
//             marginBottom: "30px",
//             fontSize: "18px",
//             lineHeight: "1.8",
//             color: "#444",
//           }}
//         >
//           <p>
//             <strong>🎬 Movie:</strong>{" "}
//             <span style={{ color: "#4a90e2" }}>
//               {movie?.title || movie?.name || "No movie selected"}
//             </span>
//           </p>
//           <p>
//             <strong>💺 Seats:</strong>{" "}
//             <span style={{ color: "#4CAF50" }}>
//               {seats?.join(", ") || "No seats selected"}
//             </span>
//           </p>
//         </div>

//         <button
//           onClick={handleConfirm}
//           style={{
//             backgroundColor: "#4a90e2",
//             color: "white",
//             padding: "14px 30px",
//             fontSize: "18px",
//             fontWeight: "500",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//             transition: "background-color 0.3s ease, transform 0.2s ease",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.backgroundColor = "#357ABD";
//             e.currentTarget.style.transform = "scale(1.05)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.backgroundColor = "#4a90e2";
//             e.currentTarget.style.transform = "scale(1)";
//           }}
//         >
//           ✅ Confirm Booking
//         </button>
//       </div>
//     </div>
//   );
// }

// export default BookingConfirmation;
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { movie, seats } = location.state || {};

  const handleConfirm = () => {
    if (!movie || !seats || seats.length === 0) {
      alert("Please select a movie and at least one seat!");
      return;
    }

    alert("🎉 Booking confirmed successfully!");
    // Pass movie and seats to payment page
    navigate("/payment", { state: { movie, seats } });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa, #e1bee7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
          maxWidth: "500px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "30px",
            fontWeight: "600",
            color: "#333",
            marginBottom: "25px",
          }}
        >
          🎟 Booking Confirmation
        </h2>

        <div
          style={{
            textAlign: "left",
            marginBottom: "30px",
            fontSize: "18px",
            lineHeight: "1.8",
            color: "#444",
          }}
        >
          <p>
            <strong>🎬 Movie:</strong>{" "}
            <span style={{ color: "#4a90e2" }}>
              {movie?.title || movie?.name || "No movie selected"}
            </span>
          </p>
          <p>
            <strong>💺 Seats:</strong>{" "}
            <span style={{ color: "#4CAF50" }}>
              {seats?.join(", ") || "No seats selected"}
            </span>
          </p>
        </div>

        <button
          onClick={handleConfirm}
          style={{
            backgroundColor: "#4a90e2",
            color: "white",
            padding: "14px 30px",
            fontSize: "18px",
            fontWeight: "500",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "background-color 0.3s ease, transform 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#357ABD";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#4a90e2";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          ✅ Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default BookingConfirmation;
