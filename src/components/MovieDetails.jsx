// MovieDetails.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function MovieDetails({ movies ,setSelectedMovie }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie)
    return (
      <h2 style={{ textAlign: "center", marginTop: "2rem", color: "#ff4b2b" }}>
        Movie not found
      </h2>
    );

  const handleBooking = () => {

    setSelectedMovie(movie);
    navigate("/select-seats");
  };

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "2rem auto",
        padding: "2rem",
        backgroundColor: "#111",
        color: "#fff",
        borderRadius: "12px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.6)",
        fontFamily: "Segoe UI",
      }}
    >

       <button
        onClick={() => navigate("/homepage")}
        style={{
          background: "transparent",
          border: "2px solid #ff4b2b",
          color: "#ff4b2b",
          padding: "0.5rem 1rem",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "1rem",
          fontWeight: "bold",
        }}
      >
        ← Back to Homepage
      </button>
      <h1 style={{ textAlign: "center", color: "#ff4b2b" }}>{movie.title}</h1>

      <div
        style={{
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          marginTop: "2rem",
        }}
      >
        {/* LEFT */}
        <img
          src={movie.poster}
          alt={movie.title}
          style={{
            width: "350px",
            borderRadius: "12px",
            boxShadow: "0 5px 20px rgba(255,75,43,0.4)",
          }}
        />

        {/* RIGHT SECTION */}
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: "1.1rem", color: "#ccc", lineHeight: "1.6" }}>
            {movie.about}
          </p>

          {/* CAST SECTION */}
          <h2 style={{ color: "#ff4b2b", marginTop: "1.5rem" }}>Cast</h2>
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            {movie.cast.map((actor, i) => (
              <div
                key={i}
                style={{
                  width: "120px",
                  textAlign: "center",
                }}
              >
                <img
                  src={actor.photo}
                  alt={actor.name}
                  style={{
                    width: "100%",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    boxShadow: "0 4px 15px rgba(255,75,43,0.4)",
                  }}
                />
                <p style={{ marginTop: "0.5rem", color: "#eee" }}>
                  {actor.name}
                </p>
              </div>
            ))}
          </div>

          {/* STREAMING */}
          <h2 style={{ color: "#ff4b2b", marginTop: "1.5rem" }}>Available On</h2>
          <ul>
            {movie.streaming.map((p, i) => (
              <li key={i} style={{ color: "#eee" }}>
                {p}
              </li>
            ))}
          </ul>

          {/* REVIEWS WITH STARS */}
          <h2 style={{ color: "#ff4b2b", marginTop: "1.5rem" }}>Reviews</h2>
          {movie.reviews.map((r, i) => (
            <div
              key={i}
              style={{
                background: "#222",
                padding: "1rem",
                borderRadius: "10px",
                marginBottom: "1rem",
                boxShadow: "0 4px 12px rgba(255,75,43,0.3)",
              }}
            >
              <strong style={{ color: "#ff4b2b" }}>{r.user}</strong>
              <div style={{ fontSize: "1.3rem", margin: "0.3rem 0" }}>
                {"⭐".repeat(r.stars || 4)}
              </div>
              <p style={{ color: "#ddd" }}>{r.comment}</p>
            </div>
          ))}

          <button
            onClick={handleBooking}
            style={{
              marginTop: "1.5rem",
              width: "100%",
              padding: "0.9rem",
              fontSize: "1.2rem",
              background: "#ff4b2b",
              border: "none",
              borderRadius: "8px",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Book Tickets
          </button>
        </div>
      </div>

      {/* TRAILER */}
      <h2 style={{ color: "#ff4b2b", marginTop: "2rem" }}>Trailer</h2>
      <div
        style={{
          position: "relative",
          paddingBottom: "56.25%",
          height: 0,
          overflow: "hidden",
          borderRadius: "10px",
          boxShadow: "0 8px 20px rgba(255,75,43,0.5)",
        }}
      >
        <iframe
          src={movie.trailer}
          title="Trailer"
          allowFullScreen
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
          }}
        ></iframe>
      </div>
    </div>
  );
}
