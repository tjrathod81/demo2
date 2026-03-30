import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Input from "./components/Input";
import Button from "./components/Button";
import "./Profile.css";

function Profile({ onLogout }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setName(savedUser.name || "");
      setEmail(savedUser.email || "");
      setPhone(savedUser.phone || "");
      setDob(savedUser.dob || "");
    }
  }, []);

  const handleSave = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    const updatedUser = { ...savedUser, phone, dob };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    alert("Profile updated successfully");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    if (onLogout) onLogout();
    navigate("/");
  };

  return (
    <>
      <Header />

      <div className="container">
        <div className="profile-card">
          <h2>User Profile</h2>

          <Input label="Name" value={name} disabled />
          <Input label="Email" value={email} disabled />
          <Input
            label="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <Input
            label="Date of Birth"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />

          <div className="button-group">
            <Button onClick={handleSave}>Save</Button>
            <Button variant="danger" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Profile