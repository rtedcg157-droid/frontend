import React, { useState, useEffect } from "react";
import "./Login.css";
import bgImage from '../assets/bgimage.jpeg'

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    const rememberedEmail = localStorage.getItem("rememberedId");
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }
  }, []);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      return;  // submission stopped if invalid email
    } else {
      setEmailError("");
    }

    if (rememberMe) {
      localStorage.setItem("rememberedId", email);
    } else {
      localStorage.removeItem("rememberedId");
    }

    localStorage.setItem("userId", email);
    localStorage.setItem("isLoggedIn", "true");
    onLogin();
  };

  return (
    <div
      className="login-container"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}>
      <form onSubmit={handleSubmit} className="login-box">
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => {
            const val = e.target.value;
            setEmail(val);
            if (validateEmail(val)) {
              setEmailError("");
            } else {
              setEmailError("Please enter a valid email address");
            }
          }}
          required
        />
        {emailError && (
          <p style={{ color: "red", fontSize: "14px" }}>{emailError}</p>
        )}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="login-options">
          <label>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember Me
          </label>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert("Please contact your administrator to reset your password.");
            }}
          >
            Forgot Password?
          </a>
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;