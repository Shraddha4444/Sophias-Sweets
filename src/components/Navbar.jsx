import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaShoppingBag, FaBars, FaTimes } from 'react-icons/fa';
import { useCart } from '../context/CartContext'; 
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { cartCount } = useCart(); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        
        {/* 1. LOGO */}
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          Sophia's <span>Sweets</span>
        </Link>

        {/* 2. LINKS (Desktop Center / Mobile Slide-down) */}
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Home
          </Link>
          
          <Link 
            to="/menu" 
            className={`nav-item ${location.pathname === '/menu' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Menu
          </Link>
          
          <Link 
            to="/about" 
            className={`nav-item ${location.pathname === '/about' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            About
          </Link>

          {/* Mobile Only Order Button */}
          <Link to="/menu" className="btn-nav mobile-btn" onClick={closeMenu}>
             Order Online
          </Link>
        </div>

        {/* 3. RIGHT ACTIONS (Cart + Hamburger) */}
        <div className="nav-actions">
          {/* Cart Icon (Always Visible) */}
          <Link to="/cart" className="cart-icon" onClick={closeMenu}>
            <FaShoppingBag />
            <span className="cart-badge">{cartCount}</span>
          </Link>
          
          {/* Desktop Only Button */}
          <Link to="/menu" className="btn-nav desktop-btn">
            Order Online
          </Link>

          {/* MOBILE TOGGLE (Moved Here to be beside Cart) */}
          <div className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;