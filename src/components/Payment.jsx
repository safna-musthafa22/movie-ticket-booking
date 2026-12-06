import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function PaymentPage({ onBookingConfirmed }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { movie, seats, dateTime } = location.state || {};
  const [selectedPayment, setSelectedPayment] = useState("");

  if (!movie || !seats || seats.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-blue-200 text-gray-800 p-4 animate-fadeIn">
        <h2 className="text-3xl font-extrabold mb-4 drop-shadow">No movie or seats selected!</h2>

        <button
          onClick={() => navigate("/homepage")}
          className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg hover:bg-blue-700 transition"
        >
          Go Back
        </button>
      </div>
    );
  }

  const total = seats.length * 160;

  const handlePay = () => {
    if (!selectedPayment) {
      alert("Please select a payment method!");
      return;
    }

    const newBooking = {
      id: Date.now(),
      movie,
      seats,
      dateTime,
      price: total,
      paymentMethod: selectedPayment,
      review: null,
    };

    if (onBookingConfirmed) onBookingConfirmed(newBooking);
    alert("Payment Successful!");
    navigate("/my-bookings");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex justify-center items-start pt-20 px-4 animate-fadeIn">
      
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-3xl flex flex-col md:flex-row overflow-hidden transform transition hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:-translate-y-1">

        {/* Left Section */}
        <div className="bg-gray-50 md:w-1/2 p-8 border-r border-gray-200">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Booking Summary</h2>

          <div className="space-y-5 text-gray-700">
            <div className="flex justify-between">
              <span className="font-semibold">🎬 Movie:</span>
              <span className="font-bold text-gray-900">{movie.title}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">💺 Seats:</span>
              <span className="font-bold text-gray-900">{seats.join(", ")}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">🕒 Date & Time:</span>
              <span className="font-bold text-gray-900">{dateTime}</span>
            </div>

            <div className="flex justify-between pt-4 border-t border-gray-300">
              <span className="text-lg font-bold text-gray-800">Total Amount:</span>
              <span className="text-blue-600 font-extrabold text-2xl">₹{total}</span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="md:w-1/2 p-8">
          <h2 className="text-3xl font-extrabold mb-6 text-gray-900">Choose Payment Method</h2>

          <div className="space-y-4">
            {["UPI", "Card Payment", "Net Banking"].map((method) => (
              <label
                key={method}
                className={`flex items-center p-4 border rounded-xl cursor-pointer transform transition-all ${
                  selectedPayment === method
                    ? "border-blue-600 bg-blue-50 shadow-md scale-[1.03]"
                    : "border-gray-300 hover:bg-gray-100 hover:shadow-sm"
                }`}
              >
                <input
                  type="radio"
                  name="pay"
                  value={method}
                  checked={selectedPayment === method}
                  onChange={() => setSelectedPayment(method)}
                  className="mr-3 w-5 h-5 accent-blue-600"
                />

                <span className="text-gray-800 font-semibold">{method}</span>
              </label>
            ))}
          </div>

          <button
            onClick={handlePay}
            className="mt-8 w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all text-lg tracking-wide"
          >
            PAY ₹{total} NOW
          </button>
        </div>
      </div>
    </div>
  );
}
