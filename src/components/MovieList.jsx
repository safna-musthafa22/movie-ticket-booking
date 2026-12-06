import React, { useState } from "react";

const movies = [
  {
    id: 1,
    title: "Avengers",
    duration: "2h 26m",
    poster: "https://www.bing.com/th/id/OIP.vKmUlmY9zp9f9M10UlT3mAHaK-?w=160&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2", 
    trailer: "https://www.youtube.com/embed/CFcO3w-CsF4?autoplay=1" 
  },
  {
    id: 2,
    title: "Interstellar",
    duration: "2h 49m",
    poster: "https://www.bing.com/th/id/OIP.x0BYF2nRoBmeurBc_ZhQcAHaEK?w=272&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    trailer: "https://www.youtube.com/embed/zSWdZVtXT7E?autoplay=1"
  },
  {
    id: 3,
    title: "Dune: Part 2",
    duration: "2h 46m",
    poster: "https://www.bing.com/th/id/OIP.-KlkbVDkp8i4QBxlElBj0gHaLH?w=160&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    trailer: "https://www.youtube.com/embed/Way9Dexny3w?autoplay=1"
  },
  {
    id: 4,
    title: "Joker",
    duration: "2h 2m",
    poster: "https://www.bing.com/th/id/OIP.6pLpnI8bil9VeqLwBK4X_QHaIV?w=171&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    trailer: "https://www.youtube.com/embed/zAGVQLHvwOY?autoplay=1"
  },
  {
   id: 5,
    title: "Lokah",
    duration: "2h 2m",
    poster: "https://www.bing.com/th/id/OIP.Sch262xOvkE4IoFg2n2RlQHaJQ?w=165&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    trailer: "https://www.youtube.com/embed/ERmkv3ZT0tA?autoplay=1"
  },
  {
   id: 6,
    title: "Jurracic World",
    duration: "2h 2m",
    poster: "https://www.bing.com/th/id/OIP.uwwwrpjl09QdgsMpLEvDZAHaE7?w=244&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    trailer: "https://www.youtube.com/embed/OApNW0uGohI?autoplay=1"
  },
   {
   id: 7,
    title: "War",
    duration: "2h 2m",
    poster: "https://www.bing.com/th/id/OIP.L6oGl0fDOmMvnue7Rw7xHQHaKX?w=160&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    trailer: "https://www.youtube.com/embed/TzmqZ57wACg?autoplay=1"
  },
   {
   id: 8,
    title: "Harry Potter",
    duration: "2h 2m",
    poster: "https://www.bing.com/th/id/OIP.6BJpNRPaxOCtaF0cOLWTwgHaEK?w=244&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    trailer: "https://www.youtube.com/embed/-l4x7PYTIj0?autoplay=1"
  },
   {
   id: 9,
    title: "Chennai Express",
    duration: "2h 2m",
    poster: "https://www.bing.com/th/id/OIP.Ym3KQjyO8-gEnBxgMAPssgHaK0?w=160&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
    trailer: "https://www.youtube.com/embed/hZGR5Sj1Bfo?autoplay=1"
  }
];

export default function MovieList({ onSelect }) {
  const [trailerUrl, setTrailerUrl] = useState("");
  const [activeMovie, setActiveMovie] = useState(null);

  const isYouTube = (url) =>
    url.includes("youtube.com") || url.includes("youtu.be");

  const handlePlayTrailer = (movie) => {
    setActiveMovie(movie);
    setTrailerUrl(movie.trailer + "&autoplay=1"); // autoplay
    window.scrollTo({ top: 0, behavior: "smooth" }); // scroll to top
  };

  const handleCloseTrailer = () => {
    setTrailerUrl("");
    setActiveMovie(null);
  };

  return (
    <div>
      {/* Trailer Section */}
      {trailerUrl && activeMovie && (
        <div className="trailer-section" style={{ textAlign: "center", marginBottom: "20px" }}>
          <h2>{activeMovie.title} - Trailer</h2>
          <iframe
            width="100%"
            height="450"
            src={trailerUrl}
            title="Movie Trailer"
            allow="autoplay; fullscreen"
            allowFullScreen
          ></iframe>
          <button className="btn" onClick={handleCloseTrailer} style={{ marginTop: "10px" }}>
            Close Trailer
          </button>
        </div>
      )}

      {/* Movie List */}
      <section className="movie-list">
        {movies.map((m) => (
          <article key={m.id} className="movie-card movie-card-new">
            <div className="poster-wrap">
              <img src={m.poster} alt={m.title} className="movie-poster-img" />
            </div>

            <div className="movie-meta">
              <h3 className="movie-title">{m.title}</h3>
              <p className="movie-duration">{m.duration}</p>

              <div className="movie-actions">
                <button
                  className="btn glass-btn"
                  onClick={() => handlePlayTrailer(m)}
                >
                  ▶ Trailer
                </button>

                <button className="btn primary" onClick={() => onSelect(m)}>
                  Book Now
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
