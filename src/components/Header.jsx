import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="logo" onClick={() => navigate("/")}>
        TaskPro
      </div>

      <nav className="nav-links">
        <button onClick={() => navigate("/create")}>Create</button>
        <button onClick={() => navigate("/manage")}>Manage</button>
        <button onClick={() => navigate("/search")}>Search</button>
        <button
          className="profile-btn"
          onClick={() => navigate("/profile")}
        >
          Profile
        </button>
      </nav>
    </header>
  );
}

export default Header