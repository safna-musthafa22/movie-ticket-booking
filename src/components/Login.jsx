import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) return setError("Enter valid email");
    if (!password) return setError("Password required");

    // ⭐ Get saved user from localStorage
    const saved = JSON.parse(localStorage.getItem("movieUser"));

    if (!saved) return setError("No account found. Please Sign up.");

    if (saved.email !== email || saved.password !== password)
      return setError("Incorrect email or password");

    const user = { name: saved.name, email: saved.email };
    onLogin(user);

    navigate('/Homepage');
  };

  return (
    <div className="auth-page">
      <form className="auth-card glass-card" onSubmit={submit}>
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />

        <button className="btn neon-btn" type="submit">Login</button>

        <p className="muted">Don't have an account? <Link to="/signup">Sign up</Link></p>
      </form>
    </div>
  );
}
