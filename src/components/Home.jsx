import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="home-page modern">
      <div className="hero-card">
        <h1 className="hero-title">Book the Best Seats in Town</h1>
        <p className="hero-subtitle">
          Discover the latest releases and book instantly.
        </p>
        <Link to="/Homepage" className="hero-btn">
          Browse Movies
        </Link>
      </div>
    </div>
  );
}
