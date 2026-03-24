import React from 'react';
import { Link } from 'react-router-dom';
// Importing specific icons from the FontAwesome library in react-icons
import { FaTwitter, FaInstagram, FaFacebookF, FaMapMarkerAlt, FaPhone, FaEnvelope, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        
        {/* COLUMN 1: BRAND & DESC */}
        <div className="footer-col brand-col">
          <h3>Sophia's Sweets</h3>
          <p className="footer-desc">
            Handcrafted cakes, organic ingredients, and a sprinkle of love in every bite. 
            Making life sweeter since 2018.
          </p>
          <div className="social-icons">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link"><FaInstagram /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-link"><FaFacebookF /></a>
          </div>
        </div>

        {/* COLUMN 2: QUICK LINKS */}
        <div className="footer-col links-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/menu">Order Now</Link></li>
          </ul>
        </div>

        {/* COLUMN 3: CONTACT INFO */}
        <div className="footer-col contact-col">
          <h4>Contact Us</h4>
          <ul className="contact-list">
            <li>
              <FaMapMarkerAlt className="contact-icon" /> 
              <span>123 Sugar Lane, Sweet City</span>
            </li>
            <li>
              <FaPhone className="contact-icon" /> 
              <span>(555) 123-4567</span>
            </li>
            <li>
              <FaEnvelope className="contact-icon" /> 
              <span>hello@sophiassweets.com</span>
            </li>
          </ul>
        </div>

        {/* COLUMN 4: NEWSLETTER (High Value Feature) */}
        <div className="footer-col newsletter-col">
          <h4>Stay Sweet</h4>
          <p>Subscribe for updates and exclusive offers.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email address" />
            <button type="submit">→</button>
          </form>
        </div>

      </div>

      {/* BOTTOM COPYRIGHT BAR */}
      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} Sophia's Sweets. All rights reserved.</p>
          <p className="made-with">Made with <FaHeart className="heart-icon" /> by SO</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;