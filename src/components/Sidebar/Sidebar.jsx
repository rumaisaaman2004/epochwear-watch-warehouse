import React, { useState } from 'react';
import { 
  FaClock, 
  FaMale, 
  FaFemale, 
  FaRunning, 
  FaGem, 
  FaUsers,
  FaFilter,
  FaChevronDown,
  FaChevronUp,
  FaStar,
  FaDollarSign
} from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = ({ onCategoryChange }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isBrandsOpen, setIsBrandsOpen] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedBrands, setSelectedBrands] = useState([]);

  const categories = [
    { id: 'all', name: 'All Watches', icon: <FaClock />, color: '#667eea' },
    { id: 'men', name: 'Men\'s Collection', icon: <FaMale />, color: '#4299e1' },
    { id: 'women', name: 'Women\'s Collection', icon: <FaFemale />, color: '#ed64a6' },
    { id: 'sports', name: 'Sports Series', icon: <FaRunning />, color: '#48bb78' },
    { id: 'luxury', name: 'Luxury Edition', icon: <FaGem />, color: '#f6ad55' },
    { id: 'unisex', name: 'Unisex Style', icon: <FaUsers />, color: '#9f7aea' },
  ];

  const brands = ['EpochWear', 'Rolex', 'Omega', 'Casio', 'Seiko', 'Fossil'];

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    onCategoryChange(categoryId);
  };

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setPriceRange([0, value]);
  };

  const handleBrandToggle = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  return (
    <div className="sidebar">
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <FaFilter className="sidebar-icon" />
        <h3>Filters</h3>
      </div>

      {/* Categories Section */}
      <div className="sidebar-section">
        <h4 className="section-title">Categories</h4>
        <div className="categories-list">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-item ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => handleCategoryClick(category.id)}
              style={{ '--category-color': category.color }}
            >
              <span className="category-icon" style={{ color: category.color }}>
                {category.icon}
              </span>
              <span className="category-name">{category.name}</span>
              {activeCategory === category.id && (
                <span className="active-indicator"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Section */}
      <div className="sidebar-section">
        <div 
          className="section-header"
          onClick={() => setIsPriceOpen(!isPriceOpen)}
        >
          <h4 className="section-title">
            <FaDollarSign className="section-icon" />
            Price Range
          </h4>
          {isPriceOpen ? <FaChevronUp /> : <FaChevronDown />}
        </div>
        
        {isPriceOpen && (
          <div className="price-range-content">
            <div className="price-values">
              <span>Rs.0</span>
              <span>Rs.{priceRange[1]}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[1]}
              onChange={handlePriceChange}
              className="price-slider"
            />
            <div className="price-inputs">
              <input 
                type="number" 
                value={priceRange[0]} 
                readOnly 
                className="price-input min"
              />
              <span>to</span>
              <input 
                type="number" 
                value={priceRange[1]} 
                onChange={(e) => setPriceRange([0, parseInt(e.target.value) || 0])}
                className="price-input max"
              />
            </div>
          </div>
        )}
      </div>

      {/* Brands Section */}
      <div className="sidebar-section">
        <div 
          className="section-header"
          onClick={() => setIsBrandsOpen(!isBrandsOpen)}
        >
          <h4 className="section-title">
            <FaStar className="section-icon" />
            Brands
          </h4>
          {isBrandsOpen ? <FaChevronUp /> : <FaChevronDown />}
        </div>
        
        {isBrandsOpen && (
          <div className="brands-list">
            {brands.map((brand) => (
              <label key={brand} className="brand-checkbox">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleBrandToggle(brand)}
                />
                <span className="checkmark"></span>
                <span className="brand-name">{brand}</span>
                <span className="brand-count">(12)</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Apply Filters Button */}
      <button className="apply-filters-btn">
        <span>Apply Filters</span>
        <FaFilter className="btn-icon" />
      </button>

      {/* Decorative Elements */}
      <div className="sidebar-decoration">
        <div className="decoration-circle"></div>
        <div className="decoration-circle"></div>
        <div className="decoration-circle"></div>
      </div>
    </div>
  );
};

export default Sidebar;