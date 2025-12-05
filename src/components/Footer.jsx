// src/components/Footer.jsx
import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        {/* About */}
        <div className="footer-section">
          <h2 className="footer-title">
            <span className="footer-icon">📘</span> Khan Academy
          </h2>
          <p className="footer-text">
            A nonprofit providing free, world-class education for anyone, anywhere.
          </p>
          <div className="footer-social">
            <a href="#" className="social-icon"><FaFacebookF /></a>
            <a href="#" className="social-icon"><FaTwitter /></a>
            <a href="#" className="social-icon"><FaInstagram /></a>
            <a href="#" className="social-icon"><FaYoutube /></a>
          </div>
        </div>

        {/* Learn */}
        <div className="footer-section">
          <h3 className="footer-subtitle">Learn</h3>
          <ul className="footer-list">
            <li>Math</li>
            <li>Science</li>
            <li>Computing</li>
            <li>Arts & Humanities</li>
          </ul>
        </div>

        {/* About */}
        <div className="footer-section">
          <h3 className="footer-subtitle">About</h3>
          <ul className="footer-list">
            <li>Our mission</li>
            <li>Our team</li>
            <li>Our supporters</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3 className="footer-subtitle">Support</h3>
          <ul className="footer-list">
            <li>Help center</li>
            <li>Contact us</li>
            <li>Donate</li>
            <li>Partners</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Khan Academy. All rights reserved.</p>
        <div className="footer-links">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Cookie Policy</span>
        </div>
      </div>
    </footer>
  );
}
