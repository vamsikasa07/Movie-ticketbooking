// import React from "react";
// import { useLocation } from "react-router-dom";

// function PaymentComponent() {
//   const location = useLocation();
//   const { movie, seats } = location.state || {};
  
//   // Suppose each seat costs ₹200
//   const seatPrice = 200;
//   const totalAmount = (seats?.length || 0) * seatPrice;

//   const handlePayment = () => {
//     if (!seats || seats.length === 0) {
//       alert("No seats selected!");
//       return;
//     }

//     const amount = totalAmount * 100; // Razorpay works in paise
//     const options = {
//       key: "rzp_test_RTq0PVLWjew5Mo", // Dummy key
//       amount,
//       currency: "INR",
//       name: "Movie Ticket Booking",
//       description: "Seat Booking Payment",
//       handler: function (response) {
//         alert("✅ Payment successful! Payment ID: " + response.razorpay_payment_id);
//         // Here you can call your backend API to save booking
//       },
//       prefill: {
//         name: "Demo User",
//         email: "demo@example.com",
//         contact: "9999999999",
//       },
//       notes: { address: "Movie Ticket Demo" },
//       theme: { color: "#4a90e2" },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//         background: "linear-gradient(135deg, #f0f4f8, #dfe9f3)",
//         padding: "20px",
//       }}
//     >
//       <div
//         style={{
//           backgroundColor: "white",
//           padding: "30px",
//           borderRadius: "15px",
//           boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
//           maxWidth: "400px",
//           width: "100%",
//           textAlign: "center",
//         }}
//       >
//         <h2 style={{ marginBottom: "20px", color: "#333" }}>
//           💳 Pay ₹{totalAmount}
//         </h2>
//         <p style={{ marginBottom: "10px", color: "#555" }}>
//           Movie: <strong>{movie?.title || movie?.name}</strong>
//         </p>
//         <p style={{ marginBottom: "20px", color: "#555" }}>
//           Seats: <strong>{seats?.join(", ")}</strong>
//         </p>
//         <button
//           onClick={handlePayment}
//           style={{
//             backgroundColor: "#4a90e2",
//             color: "white",
//             padding: "14px 30px",
//             fontSize: "18px",
//             fontWeight: "500",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//             marginTop: "20px",
//             transition: "0.3s",
//           }}
//           onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#357ABD")}
//           onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4a90e2")}
//         >
//           💳 Proceed to Pay
//         </button>
//       </div>
//     </div>
//   );
// }

// export default PaymentComponent;
import React from "react";
import { useLocation } from "react-router-dom";

function PaymentComponent() {
  const location = useLocation();
  const { movie, seats } = location.state || {};

  // Suppose each seat costs ₹200
  const seatPrice = 200;
  const totalAmount = (seats?.length || 0) * seatPrice;

  const handlePayment = () => {
    if (!seats || seats.length === 0) {
      alert("No seats selected!");
      return;
    }

    const amount = totalAmount * 100; // Razorpay works in paise
    const options = {
      key: "rzp_test_RTqV2FleMYgdpv", // ✅ Your actual Razorpay key ID
      amount,
      currency: "INR",
      name: "Movie Ticket Booking",
      description: "Seat Booking Payment",
      handler: function (response) {
        alert("✅ Payment successful! Payment ID: " + response.razorpay_payment_id);
        // TODO: Call backend API to save booking
      },
      notes: { address: "Movie Ticket Demo" },
      theme: { color: "#4a90e2" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f0f4f8, #dfe9f3)",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          maxWidth: "400px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "20px", color: "#333" }}>
          💳 Pay ₹{totalAmount}
        </h2>
        <p style={{ marginBottom: "10px", color: "#555" }}>
          Movie: <strong>{movie?.title || movie?.name}</strong>
        </p>
        <p style={{ marginBottom: "20px", color: "#555" }}>
          Seats: <strong>{seats?.join(", ")}</strong>
        </p>
        <button
          onClick={handlePayment}
          style={{
            backgroundColor: "#4a90e2",
            color: "white",
            padding: "14px 30px",
            fontSize: "18px",
            fontWeight: "500",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "20px",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#357ABD")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4a90e2")}
        >
          💳 Proceed to Pay
        </button>
      </div>
    </div>
  );
}

export default PaymentComponent;
