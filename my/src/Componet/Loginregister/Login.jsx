import React, { useState } from 'react';
import './Login.css';
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";

const Login = () => {
  // Login states
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register states
  const [registerUsername, setRegisterUsername] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');

  const [action, setAction] = useState('');

  // Switch to registration form
  const registerLink = () => {
    setAction('active');
    setLoginUsername('');
    setLoginPassword('');
  };

  // Switch to login form
  const loginLink = () => {
    setAction('');
    setRegisterUsername('');
    setRegisterEmail('');
    setRegisterPassword('');
  };

  // Handle login form submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5298/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword
        })
      });

      const result = await response.json();

      if (response.ok) {
        localStorage.setItem('authToken', result.token || 'dummy-token'); // Backend should ideally return a real token
        localStorage.setItem('username', result.username);
        window.location.href = '/dashboard';
      } else {
        alert(`❌ Login failed: ${result.error || result.message || "Invalid credentials"}`);
        setLoginPassword('');
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("❌ Server error during login. Please try again.");
    }
  };

  // Handle registration form submission
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5298/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: registerUsername,
          email: registerEmail,
          password: registerPassword
        })
      });

      const result = await response.json();

      if (response.ok) {
        setAction('');
        setLoginUsername(registerUsername);
        setLoginPassword(registerPassword);
      } else {
        alert(`❌ Registration failed: ${result.error || result.message || "Bad Request"}`);
        setRegisterPassword('');
      }
    } catch (err) {
      console.error("Registration Error:", err);
      alert("❌ Server error during registration. Please try again.");
    }
  };

  return (
    <div className="auth-background">
      <div className={`wrapper ${action}`}>
        {/* Login Form */}
        <div className="form-box login">
          <form onSubmit={handleLoginSubmit}>
            <h1>Login</h1>
            <div className="input-box">
              <input
                type="text"
                placeholder="Username"
                required
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
              />
              <FaUser className="icon" />
            </div>
            <div className="input-box">
              <input
                type="password"
                placeholder="Password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
              <FaLock className="icon" />
            </div>
            <div className="remember-forgot">
              <label><input type="checkbox" /> Remember me</label>
              <a href="/forgotpassword">Forgot Password?</a>
            </div>
            <button type="submit">Login</button>
            <div className="register-link">
              <p>Don't have an account? <a href="#" onClick={registerLink}>Register</a></p>
            </div>
          </form>
        </div>

        {/* Registration Form */}
        <div className="form-box register">
          <form onSubmit={handleRegisterSubmit}>
            <h1>Registration</h1>
            <div className="input-box">
              <input
                type="text"
                placeholder="Username"
                required
                value={registerUsername}
                onChange={(e) => setRegisterUsername(e.target.value)}
              />
              <FaUser className="icon" />
            </div>
            <div className="input-box">
              <input
                type="email"
                placeholder="Email"
                required
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
              />
              <FaEnvelope className="icon" />
            </div>
            <div className="input-box">
              <input
                type="password"
                placeholder="Password"
                required
                value={registerPassword}
                onChange={(e) => setRegisterPassword(e.target.value)}
              />
              <FaLock className="icon" />
            </div>
            <div className="remember-forgot">
              <label><input type="checkbox" required /> I agree to the terms & conditions</label>
            </div>
            <button type="submit">Register</button>
            <div className="login-link">
              <p>Already have an account? <a href="#" onClick={loginLink}>Login</a></p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
