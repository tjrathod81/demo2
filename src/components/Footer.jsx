import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column">
          <h4>Product</h4>
          <p>Overview</p>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <p>About Us</p>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <p>Help Center</p>
        </div>

        <div className="footer-column wide">
          <p className="mt small">© 2026 Task Pro.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer