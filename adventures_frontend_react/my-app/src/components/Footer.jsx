import React from "react";
import "./footer.css"; // Import footer styles
import facebookIcon from "../assets/icons/facebook.png";
import instagramIcon from "../assets/icons/instagram.png";
import twitterIcon from "../assets/icons/twitter.png";
import youtubeIcon from "../assets/icons/youtube.png";

const Footer = () => {
 return(
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-about">
          <h2>About Adventure Travelling</h2>
          <p>
            Adventure Travelling is your gateway to unforgettable journeys! Whether you're hiking, sailing, or exploring new cultures, we bring you the best travel experiences worldwide.
          </p>
          <p>
            Start your next adventure with us and make memories that last a lifetime! 🌍✈️🏔️
          </p>
        </div>

        {/* Quick Links Section */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#adventures">Adventures</a></li>
            <li><a href="#footer">Contact</a></li>
            <li><a href="#login">Log In</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><strong>Email:</strong> adventure@travel.com</p>
          <p><strong>Phone:</strong> +1 234 567 890</p>
          <p><strong>Location:</strong> 123 Adventure St, mayiladuthurai,609110</p>

          {/* Social Media Icons (Downloaded Images) */}
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <img src={facebookIcon} alt="Facebook" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <img src={instagramIcon} alt="Instagram" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <img src={twitterIcon} alt="Twitter" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <img src={youtubeIcon} alt="YouTube" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Adventure Travelling. All Rights Reserved.</p>
      </div>
    </footer>

 );
};

export default Footer;
