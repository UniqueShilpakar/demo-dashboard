import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* About Section */}
            <div className="footer-section">
              <h3 className="footer-title">PESA</h3>
              <p className="footer-text">
                Prabhat English Secondary School Futsal Tournament organized by PESA 
                (Prabhat Ex-Students Association).
              </p>
              <div className="footer-social">
                <a href="#" className="social-link" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className="social-link" aria-label="Twitter">
                  <Twitter size={20} />
                </a>
                <a href="#" className="social-link" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            {/* Contact Section */}
            <div className="footer-section">
              <h3 className="footer-title">Contact</h3>
              <ul className="footer-links">
                <li>
                  <MapPin size={18} />
                  <span>Prabhat English Secondary School<br/>Kathmandu, Nepal</span>
                </li>
                <li>
                  <Phone size={18} />
                  <span>+977-1234-5678</span>
                </li>
                <li>
                  <Mail size={18} />
                  <span>contact@pesa.org</span>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#standings">Standings</a></li>
                <li><a href="#sponsors">Sponsors</a></li>
              </ul>
            </div>

            {/* Info Section */}
            <div className="footer-section">
              <h3 className="footer-title">Social Media Links</h3>
              <p className="footer-text">
                Follow us on social media for live updates and tournament news.
              </p>
              <div className="footer-social-links">
                <a href="#" className="social-badge">Facebook</a>
                <a href="#" className="social-badge">Twitter</a>
                <a href="#" className="social-badge">Instagram</a>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <p className="copyright">
              &copy; 2024 Prabhat English Secondary School. All rights reserved.
            </p>
            <div className="footer-links-bottom">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
