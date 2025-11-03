import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";

const API_URL = "http://localhost:5000/api/users"; 

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const registerUser = async () => {
    try {
      const response = await axios.post(`${API_URL}/register`, { name, email, password });
      setName("");
      setEmail("");
      setPassword("");
      alert(response.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed")
    }}
 
  return (
    <div className="login-container">
      <div className="left-section">
        <h1>Adventure <span>User Login Page</span></h1>
        <p>Start your adventure with a secure experience.</p>
      </div>

      <div className="login-box">
        <h2>Welcome to Adventure Users! 👋</h2>
        <p className="subtitle">Please sign in or create an account</p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="btn register-btn" onClick={registerUser}>Log-in</button>

        <p className="create-account">New on our platform? <a href="/register">Create an account</a></p>
      </div>
    </div>
  );
};

export default Login;
