import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Navigate } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, user } = useContext(AuthContext);
  // const { t } = useContext(LanguageContext);
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/" />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/admin");
    } catch (error) {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="login-page animate-fade-in">
      <div className="login-card glass-panel">
        <h2 className="gold-text">Admin Login</h2>
        <p className="subtitle text-secondary">Authorized Personnel Only</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@royaldoors.uz"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn-primary w-100 mt-4">
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
