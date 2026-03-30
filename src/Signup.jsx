import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import Input from "./components/Input"
import Button from "./components/Button"
import "./Signup.css"

function Signup({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) return alert("All fields are required");

    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const exists = users.find(u => u.email === email);
    if (exists) return alert("User with this email already exists");

    const newUser = { name, email, password };

    // Add new user to users array
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Set current session
    localStorage.setItem("user", JSON.stringify(newUser));

    // Notify App that user is logged in
    if (onLogin) onLogin(newUser);

    // Go to profile
    navigate("/profile");
  };

  return (
    <div className="container">
      <div className="card">
        <div className="form-section">
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit}>
            <Input
              label="Full Name"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Input
              label="Email"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button type="submit" variant="primary">
              Sign Up
            </Button>
          </form>

          <p className="login-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Login</span>
          </p>
        </div>

        <div className="image-section">
          <img src="/sf.jpeg" alt="Illustration" />
        </div>
      </div>
    </div>
  );
}

export default Signup