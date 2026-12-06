import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup({ onSignup }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    if (!name.trim()) return setError("Name is required");
    if (!email.includes("@")) return setError("Enter a valid email");
    if (password.length < 6)
      return setError("Password must be at least 6 characters");

    const user = { name, email, password };

    // ⭐ Save to localStorage
    localStorage.setItem("movieUser", JSON.stringify(user));

    onSignup(user);
    navigate('/Homepage');
  };

  return (
    <div className="auth-page">
      <form className="auth-card glass-card" onSubmit={submit}>
        <h2>Create Account</h2>

        {error && <p className="error">{error}</p>}

        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />

        <button className="btn neon-btn" type="submit">Sign Up</button>
      </form>
    </div>
  );
}
