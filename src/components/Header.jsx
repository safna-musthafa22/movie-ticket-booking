import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header({ user, onLogout }) {
  const navigate = useNavigate();

  const logoutUser = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <header className="top-header">

      {/* APP TITLE */}
      <div className="title">Movie Ticket Booking</div>

      {/* TOP NAV ITEMS + PROFILE */}
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        
        {/* TOP NAVIGATION LINKS */}
        <nav className="top-nav" style={{ display: "flex", gap: "15px" }}>
          <Link to="/">Home</Link>
          <Link to="/Homepage">Movies</Link>
          <Link to="/my-bookings">My Bookings</Link>
          <Link to="/profile">Settings</Link>
        </nav>

        {/* Logout button */}
        {user && (
          <button
            className="btn"
            style={{
              padding: "8px 12px",
              borderRadius: "10px",
              border: "none",
              background: "var(--glass)",
              color: "#ff94a6",
              fontWeight: 600,
              cursor: "pointer"
            }}
            onClick={logoutUser}
          >
            Logout
          </button>
        )}

        {/* Profile Avatar */}
        <Link to="/profile" className="profile-link">
          <div className="avatar">
            {user ? user.name[0].toUpperCase() : 'Prof'}
          </div>
        </Link>

      </div>
    </header>
  );
}
