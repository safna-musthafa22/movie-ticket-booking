import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage({ movies }) {
  const [language, setLanguage] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  // Filter by search + language
  const filteredMovies = movies.filter((m) => {
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLanguage = language === "All" || m.language === language;
    return matchesSearch && matchesLanguage;
  });

  return (
    <div className="home-page-container">

      {/* SEARCH BAR */}
      <section className="search-section" style={{ margin: "1.5rem 0", textAlign: "center" }}>
        <div
          style={{
            position: "relative",
            display: "inline-block",
            width: "90%",
            maxWidth: "450px",
          }}
        >
          <input
            type="text"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: "0.6rem 1rem 0.6rem 2.5rem",
              width: "100%",
              borderRadius: "30px",
              border: "2px solid #ff4b2b",
              outline: "none",
              fontSize: "1rem",
              backgroundColor: "#222",
              color: "#fff",
              boxShadow: "0 4px 12px rgba(255,75,43,0.3)",
              transition: "all 0.3s ease",
            }}
          />
          <span
            style={{
              position: "absolute",
              left: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#ff4b2b",
              fontSize: "1.1rem",
              pointerEvents: "none",
            }}
          >
            🔍
          </span>
        </div>
      </section>

      {/* 🔥 TRENDING SLIDER */}
      <section className="trending-section">
        <h2 className="section-title">🔥 Trending Now</h2>

        <div
          style={{
            width: "100%",
            overflow: "hidden",
            position: "relative",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "20px",
              width: `${filteredMovies.length * 260}px`,
              animation: "slide 18s linear infinite",
            }}
          >
            {filteredMovies.map((m) => (
              <div
                key={m.id}
                style={{
                  minWidth: "240px",
                  background: "#111",
                  borderRadius: "15px",
                  padding: "10px",
                  textAlign: "center",
                  boxShadow: "0 4px 12px rgba(255,75,43,0.4)",
                }}
              >
                <img
                  src={m.poster}
                  alt={m.title}
                  style={{
                    width: "100%",
                    height: "300px",
                    borderRadius: "12px",
                    objectFit: "cover",
                  }}
                />
                <p style={{ marginTop: "10px", fontWeight: "bold", color: "#fff" }}>
                  {m.title}
                </p>
                <button
                  className="details-button"
                  onClick={() => navigate(`/movie/${m.id}`)}
                >
                  Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🌍 Language Selector */}
      <section className="language-section">
        <label>Select Language:</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>All</option>
          <option>English</option>
          <option>Malayalam</option>
          <option>Tamil</option>
          <option>Hindi</option>
          <option>Telugu</option>
        </select>
      </section>

      {/* ⭐ Popular Movies */}
      <section className="popular-section">
        <h2 className="section-title">⭐ Popular Movies ({language})</h2>
        <div className="movie-grid">
          {filteredMovies.slice(0, 4).map((m) => (
            <div key={m.id} className="movie-card">
              <img src={m.poster} alt={m.title} className="movie-img" />
              <p className="movie-title">{m.title}</p>
              <button
                className="details-button"
                onClick={() => navigate(`/movie/${m.id}`)}
              >
                Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 🚀 Upcoming Movies */}
      <section className="upcoming-section">
        <h2 className="section-title">🚀 Upcoming Movies</h2>
        <div className="movie-grid">
          {filteredMovies.slice(4, 8).map((m) => (
            <div key={m.id} className="movie-card">
              <img src={m.poster} alt={m.title} className="movie-img" />
              <p className="movie-title">{m.title}</p>
              <button
                className="details-button"
                onClick={() => navigate(`/movie/${m.id}`)}
              >
                Details
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
