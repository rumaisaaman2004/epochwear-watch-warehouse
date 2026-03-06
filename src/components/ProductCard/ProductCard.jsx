import React, { useState } from 'react';
import { FaShoppingCart, FaHeart, FaStar, FaEye, FaCheck } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showAddedAnimation, setShowAddedAnimation] = useState(false);
  const { addToCart, cartItems } = useCart();

  const cartItem = cartItems.find(item => item.id === product.id);
  const currentQuantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    addToCart(product);
    setShowAddedAnimation(true);
    setTimeout(() => setShowAddedAnimation(false), 1500);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar 
          key={i} 
          className={`star ${i <= rating ? 'filled' : 'empty'}`}
        />
      );
    }
    return stars;
  };

  return (
    <div 
      className={`product-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Badge */}
      {!product.inStock && (
        <div className="product-badge out-of-stock">Out of Stock</div>
      )}
      {product.originalPrice && (
        <div className="product-badge sale">Sale!</div>
      )}
      
      {/* Product Image */}
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image"
        />
        
        {/* Image Overlay - Quick View */}
        <div className={`image-overlay ${isHovered ? 'visible' : ''}`}>
          <button className="quick-view-btn">
            <FaEye /> Quick View
          </button>
        </div>

        {/* Like Button */}
        <button 
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          onClick={() => setIsLiked(!isLiked)}
        >
          <FaHeart />
        </button>

        {/* Added to Cart Animation */}
        {showAddedAnimation && (
          <div className="added-animation">
            <FaCheck className="check-icon" />
            <span>Added!</span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="product-details">
        <div className="product-brand">{product.brand}</div>
        <h3 className="product-name">{product.name}</h3>
        
        {/* Rating */}
        <div className="product-rating">
          <div className="stars">
            {renderStars(product.rating)}
          </div>
          <span className="rating-count">({Math.floor(Math.random() * 100) + 20})</span>
        </div>

        {/* Price */}
        <div className="product-price">
          <span className="current-price">${product.price}</span>
          {product.originalPrice && (
            <span className="original-price">${product.originalPrice}</span>
          )}
        </div>

        {/* Quantity and Add to Cart */}
        <div className="product-actions">
          {currentQuantity > 0 ? (
            <div className="quantity-controls">
              <span className="in-cart-badge">
                {currentQuantity} in cart
              </span>
            </div>
          ) : null}
          
          <button 
            className={`add-to-cart-btn ${!product.inStock ? 'disabled' : ''}`}
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            <FaShoppingCart className="cart-icon" />
            <span>{!product.inStock ? 'Out of Stock' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>

      {/* Hover Info Card */}
      <div className={`hover-info ${isHovered ? 'visible' : ''}`}>
        <div className="info-item">
          <span className="info-label">Free Shipping</span>
        </div>
        <div className="info-item">
          <span className="info-label">2 Year Warranty</span>
        </div>
        <div className="info-item">
          <span className="info-label">30-Day Returns</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;