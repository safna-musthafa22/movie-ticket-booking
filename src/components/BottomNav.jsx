import React from 'react';
import { Link } from 'react-router-dom';

export default function BottomNav({ onChatToggle }) {
  return (
    <>
      {/* BOTTOM NAV LINKS */}
      {/* <nav className="bottom-nav">
        <Link to="/">Home</Link>
        <Link to="/Homepage">Movies</Link>
        <Link to="/my-bookings">My Bookings</Link>
        <Link to="/profile">Settings</Link>
     

      </nav> */}

      {/* FLOATING CHAT BUTTON
      <button
        className="chatbot-btn"
        onClick={onChatToggle}   // function passed from App.jsx
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          border: 'none',
          background: '#4f9aff',
          color: '#fff',
          fontSize: '24px',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          zIndex: 1000
        }}
      >
        💬
      </button> */}
    </>
  );
}
