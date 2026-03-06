import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaBars, FaTimes, FaSearch, FaUser } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = ({ onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartCount } = useCart();

  // Change navbar style on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = getCartCount();

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Logo and Brand */}
          <div className="navbar-logo">
            <span className="logo-text">EpochWear</span>
            <span className="logo-dot">.</span>
          </div>

          {/* Desktop Menu */}
          <div className="navbar-menu">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#watches" className="nav-link">Watches</a>
            <a href="#collections" className="nav-link">Collections</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>

          {/* Search Bar - Desktop */}
          <div className="navbar-search">
            <input 
              type="text" 
              placeholder="Search watches..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <FaSearch className="search-icon" />
          </div>

          {/* Right Icons */}
          <div className="navbar-icons">
            <button className="icon-btn user-btn">
              <FaUser />
            </button>
            <button className="icon-btn cart-btn" onClick={onCartClick}>
              <FaShoppingCart />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <span className="mobile-logo">EpochWear</span>
          <button className="close-menu" onClick={() => setIsMobileMenuOpen(false)}>
            <FaTimes />
          </button>
        </div>
        <div className="mobile-menu-content">
          <a href="#home" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="#watches" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Watches</a>
          <a href="#collections" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Collections</a>
          <a href="#about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="#contact" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          
          {/* Mobile Search */}
          <div className="mobile-search">
            <input 
              type="text" 
              placeholder="Search watches..." 
              className="mobile-search-input"
            />
            <FaSearch className="mobile-search-icon" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;