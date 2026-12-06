import React from "react";
import { useNavigate } from "react-router-dom";

export default function BookingSummary({ movie, seats, dateTime }) {
  const navigate = useNavigate();

  if (!movie) return null;

  const total = seats.length * 200;

  const handleConfirm = () => {
    // Navigate to PaymentPage and pass state
    navigate("/payment", { state: { movie, seats, dateTime } });
  };

  return (
    <div
      className="booking-summary-card"
      style={{
        padding: "1.5rem",
        borderRadius: "12px",
        backgroundColor: "#111",
        color: "#fff",
        boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
      }}
    >
      <h3 style={{ marginBottom: "1rem", color: "#ff4b2b" }}>Booking Summary</h3>
      <p style={{ color: "#ccc", marginBottom: "0.5rem" }}>{movie.title}</p>
      <p style={{ marginBottom: "0.5rem" }}>Seats: {seats.join(", ")}</p>
      <p style={{ marginBottom: "0.5rem" }}>Date & Time: {dateTime || "Not selected"}</p>
      <p style={{ marginBottom: "1rem", fontWeight: "bold" }}>Total: ₹{total}</p>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <button
          style={{
            background: "transparent",
            border: "1px solid #ccc",
            color: "#ccc",
            padding: "0.7rem 1.2rem",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "all 0.3s",
          }}
          onClick={() => navigate("/homepage")}
        >
          Back
        </button>

        <button
          style={{
            background: "linear-gradient(90deg, #ff7e5f, #ff4b2b)",
            color: "#fff",
            padding: "0.7rem 1.5rem",
            border: "none",
            borderRadius: "12px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(255,75,43,0.4)",
            transition: "all 0.3s",
          }}
          onClick={handleConfirm}
        >
          Confirm & Pay
        </button>
      </div>
    </div>
  );
}
