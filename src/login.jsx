import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import Input from "./components/Input"
import Button from "./components/Button"
import "./login.css"

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser) {
      if (email === savedUser.email && password === savedUser.password) {
        alert("Login successful!");
        navigate("/profile");
      } else {
        alert("Email or password is incorrect!");
      }
    } else {
      alert("No user found! Please sign up first.");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="form-section">
          <h2>Welcome Back</h2>

          <form onSubmit={handleSubmit}>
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
              Log In
            </Button>
          </form>

          <p className="signup-text">
            No account?{" "}
            <span onClick={() => navigate("/signup")}>Sign Up</span>
          </p>
        </div>

        <div className="image-section">
          <img src="/sf.jpeg" alt="Illustration" />
        </div>
      </div>
    </div>
  );
}

export default Login