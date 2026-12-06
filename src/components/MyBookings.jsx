import React, { useState } from "react";
import jsPDF from "jspdf";
import QRCode from "qrcode";

export default function MyBookings({
  bookings,
  onCancel,
  onRefund,
  onBack,
  onEditBooking,
  onSaveReview
}) {
  const [activeReviewId, setActiveReviewId] = useState(null);
  const [rating, setRating] = useState(0);
  const [mood, setMood] = useState("");
  const [reviewText, setReviewText] = useState("");

  const moods = [
    { emoji: "😡", label: "Angry" },
    { emoji: "😕", label: "Not Good" },
    { emoji: "🙂", label: "Okay" },
    { emoji: "😍", label: "Loved It" },
    { emoji: "🤩", label: "Amazing" }
  ];

  /* -------------------------------------------------------
      ✅ DOWNLOAD TICKET (PDF)
  --------------------------------------------------------*/
  const downloadTicket = async (booking) => {
    const doc = new jsPDF();

    const qr = await QRCode.toDataURL(String(booking.id));

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("🎬 MOVIE TICKET", 20, 20);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);

    doc.text(`Movie: ${booking.movie.title}`, 20, 40);
    doc.text(`Date & Time: ${new Date(booking.dateTime).toLocaleString()}`, 20, 55);
    doc.text(`Seats: ${booking.seats.join(", ")}`, 20, 70);
    doc.text(`Price: ₹${booking.price}`, 20, 85);
    doc.text(`Booking ID: ${booking.id}`, 20, 100);

    doc.addImage(qr, "PNG", 150, 40, 40, 40);

    doc.save(`Ticket_${booking.id}.pdf`);
  };

  /* -------------------------------------------------------
      OPEN REVIEW BOX
  --------------------------------------------------------*/
  const openReviewBox = (b) => {
    setActiveReviewId(b.id);
    setRating(b.review?.rating || 0);
    setMood(b.review?.mood || "");
    setReviewText(b.review?.text || "");
  };

  /* -------------------------------------------------------
      SUBMIT REVIEW
  --------------------------------------------------------*/
  const submitReview = (id) => {
    onSaveReview(id, {
      rating,
      mood,
      text: reviewText,
      date: new Date().toLocaleString()
    });

    setActiveReviewId(null);
    setRating(0);
    setMood("");
    setReviewText("");
  };

  /* -------------------------------------------------------
      DELETE REVIEW
  --------------------------------------------------------*/
  const deleteReview = (id) => {
    onSaveReview(id, null);
  };

  return (
    <div className="bookings-page">
      <h2>My Bookings</h2>

      {bookings.length === 0 ? (
        <p className="muted">No bookings yet — go book a movie!</p>
      ) : (
        <ul className="bookings-list" style={{ padding: 0 }}>
          {bookings.map((b) => (
            <li
              key={b.id}
              className="booking-item booking-summary-card"
              style={{
                marginBottom: "20px",
                background: "var(--card)",
                padding: "16px",
                borderRadius: "14px",
                listStyle: "none",
                border: "1px solid #1f2937"
              }}
            >
              {/* MOVIE DETAILS */}
              <div
                style={{
                  display: "flex",
                  gap: "14px",
                  alignItems: "center"
                }}
              >
                <img
                  src={b.movie.poster}
                  alt={b.movie.title}
                  style={{
                    width: "70px",
                    height: "95px",
                    borderRadius: "10px",
                    objectFit: "cover"
                  }}
                />

                <div>
                  <div
                    style={{
                      fontSize: "1.1em",
                      fontWeight: 600,
                      color: "#fff"
                    }}
                  >
                    {b.movie.title}
                  </div>

                  <div className="muted">
                    {new Date(b.dateTime).toLocaleString()}
                  </div>

                  <div className="muted">Seats: {b.seats.join(", ")}</div>

                  <div
                    style={{
                      marginTop: "4px",
                      color: "var(--accent)",
                      fontWeight: 600
                    }}
                  >
                    ₹{b.price}
                  </div>
                </div>
              </div>

              {/* REVIEW SECTION */}
              {b.review ? (
                <div style={{ marginTop: "12px" }}>
                  <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                    <span style={{ fontSize: "1.3em" }}>{b.review.mood}</span>
                    <span>{"⭐".repeat(b.review.rating)}</span>
                  </div>

                  <p>{b.review.text}</p>

                  <p
                    className="muted"
                    style={{ fontSize: "0.8em" }}
                  >
                    Reviewed on {b.review.date}
                  </p>

                  <button
                    onClick={() => openReviewBox(b)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "10px",
                      border: "1px solid var(--accent)",
                      background: "transparent",
                      color: "var(--accent)"
                    }}
                  >
                    Edit Review
                  </button>

                  <button
                    onClick={() => deleteReview(b.id)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "10px",
                      background: "#b91c1c",
                      color: "#fff",
                      marginLeft: "10px"
                    }}
                  >
                    Delete
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => openReviewBox(b)}
                  style={{
                    marginTop: "10px",
                    padding: "6px 14px",
                    background: "var(--accent)",
                    color: "#fff",
                    borderRadius: "10px",
                    fontWeight: 600
                  }}
                >
                  Write Review
                </button>
              )}

              {/* REVIEW INPUT BOX */}
              {activeReviewId === b.id && (
                <div
                  style={{
                    marginTop: "14px",
                    padding: "12px",
                    background: "#0f172a",
                    borderRadius: "12px",
                    border: "1px solid #1e293b"
                  }}
                >
                  {/* MOODS */}
                  <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                    {moods.map((m) => (
                      <span
                        key={m.label}
                        onClick={() => setMood(m.emoji)}
                        style={{
                          cursor: "pointer",
                          fontSize: "1.8em",
                          opacity: mood === m.emoji ? 1 : 0.4
                        }}
                      >
                        {m.emoji}
                      </span>
                    ))}
                  </div>

                  {/* RATING */}
                  <div style={{ marginBottom: "12px" }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span
                        key={s}
                        onClick={() => setRating(s)}
                        style={{
                          cursor: "pointer",
                          fontSize: "1.6em",
                          color: s <= rating ? "gold" : "#555"
                        }}
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  {/* TEXT */}
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Write your review..."
                    rows="3"
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "10px",
                      background: "#1e293b",
                      border: "1px solid #334155",
                      color: "#fff"
                    }}
                  />

                  <button
                    onClick={() => submitReview(b.id)}
                    style={{
                      marginTop: "10px",
                      padding: "8px 18px",
                      background: "var(--accent)",
                      color: "#fff",
                      borderRadius: "10px",
                      fontWeight: 600
                    }}
                  >
                    Submit Review
                  </button>
                </div>
              )}

              {/* ACTION BUTTONS */}
              <div
                style={{
                  marginTop: "12px",
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap"
                }}
              >
                <button
                  onClick={() => onCancel(b.id)}
                  style={{
                    border: "1px solid var(--accent)",
                    padding: "6px 12px",
                    borderRadius: "10px",
                    background: "transparent",
                    color: "var(--accent)"
                  }}
                >
                  Cancel
                </button>

                <button
                  onClick={() => onRefund(b.id)}
                  style={{
                    background: "var(--accent)",
                    padding: "6px 12px",
                    borderRadius: "10px",
                    color: "#fff"
                  }}
                >
                  Refund
                </button>

                <button
                  onClick={() => downloadTicket(b)}
                  style={{
                    background: "#10b981",
                    padding: "6px 14px",
                    borderRadius: "10px",
                    color: "#fff",
                    fontWeight: 600
                  }}
                >
                  🎫 Ticket
                </button>

                <button
                  onClick={() => onEditBooking(b)}
                  style={{
                    border: "1px solid var(--accent)",
                    background: "#1e293b",
                    padding: "6px 12px",
                    borderRadius: "10px",
                    color: "var(--accent)"
                  }}
                >
                  Edit Seats
                </button>

                <button
                  onClick={onBack}
                  style={{
                    background: "#242a38",
                    border: "1px solid var(--accent)",
                    padding: "6px 14px",
                    borderRadius: "10px",
                    color: "var(--accent)"
                  }}
                >
                  Back
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
