import React, { useState } from 'react';
import { FaShoppingCart, FaTrash, FaPlus, FaMinus, FaTimes, FaArrowRight, FaGift, FaShippingFast, FaShieldAlt } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import './Cart.css';

const Cart = ({ onClose, onCheckout }) => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 15.99;
  const tax = subtotal * 0.08; // 8% tax
  const discount = promoApplied ? subtotal * 0.1 : 0; // 10% discount
  const total = subtotal + shipping + tax - discount;

  const handlePromoApply = () => {
    if (promoCode.toUpperCase() === 'SAVE10' || promoCode.toUpperCase() === 'WELCOME20') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code');
    }
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity >= 0) {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      setIsCheckingOut(false);
      onCheckout();
    }, 1500);
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-container" onClick={(e) => e.stopPropagation()}>
        {/* Cart Header */}
        <div className="cart-header">
          <div className="cart-title">
            <FaShoppingCart className="cart-icon" />
            <h2>Your Cart</h2>
            <span className="cart-count">{cartItems.length}</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {cartItems.length === 0 ? (
          // Empty Cart
          <div className="empty-cart">
            <div className="empty-cart-animation">
              <FaShoppingCart className="empty-cart-icon" />
              <div className="empty-cart-circle"></div>
            </div>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added any watches yet</p>
            <button className="continue-shopping-btn" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="cart-items">
              {cartItems.map((item, index) => (
                <div key={item.id} className="cart-item" style={{ animationDelay: `.${index * 0.1}s` }}>
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                    {!item.inStock && <span className="out-of-stock-badge">Out of Stock</span>}
                  </div>
                  
                  <div className="item-details">
                    <div className="item-header">
                      <div>
                        <h4 className="item-name">{item.name}</h4>
                        <p className="item-brand">{item.brand}</p>
                      </div>
                      <button 
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <FaTrash />
                      </button>
                    </div>

                    <div className="item-price">${item.price}</div>

                    <div className="item-actions">
                      <div className="quantity-control">
                        <button 
                          className="qty-btn"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        >
                          <FaMinus />
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          className="qty-btn"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        >
                          <FaPlus />
                        </button>
                      </div>
                      <div className="item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="promo-section">
              <div className="promo-input-group">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className={`promo-input ${promoError ? 'error' : ''} ${promoApplied ? 'applied' : ''}`}
                  disabled={promoApplied}
                />
                <button 
                  className={`apply-promo-btn ${promoApplied ? 'applied' : ''}`}
                  onClick={handlePromoApply}
                  disabled={promoApplied}
                >
                  {promoApplied ? 'Applied!' : 'Apply'}
                </button>
              </div>
              {promoError && <p className="promo-error">{promoError}</p>}
              {promoApplied && (
                <p className="promo-success">10% discount applied!</p>
              )}
            </div>

            {/* Cart Summary */}
            <div className="cart-summary">
              <h3>Order Summary</h3>
              
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="summary-row">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="free-shipping">FREE</span>
                ) : (
                  <span>${shipping.toFixed(2)}</span>
                )}
              </div>
              
              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              
              {discount > 0 && (
                <div className="summary-row discount">
                  <span>Discount (10%)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              
              <div className="summary-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Benefits */}
            <div className="checkout-benefits">
              <div className="benefit-item">
                <FaShippingFast className="benefit-icon" />
                <div className="benefit-text">
                  <span>Free Shipping</span>
                  <small>On orders over Rs.500</small>
                </div>
              </div>
              <div className="benefit-item">
                <FaShieldAlt className="benefit-icon" />
                <div className="benefit-text">
                  <span>Secure Payment</span>
                  <small>100% protected</small>
                </div>
              </div>
              <div className="benefit-item">
                <FaGift className="benefit-icon" />
                <div className="benefit-text">
                  <span>Gift Wrap</span>
                  <small>Available</small>
                </div>
              </div>
            </div>

            {/* Cart Actions */}
            <div className="cart-actions">
              <button className="clear-cart-btn" onClick={clearCart}>
                Clear Cart
              </button>
              <button 
                className={`checkout-btn ${isCheckingOut ? 'checking-out' : ''}`}
                onClick={handleCheckout}
                disabled={isCheckingOut}
              >
                {isCheckingOut ? (
                  <>
                    <span className="checkout-spinner"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    Proceed to Checkout
                    <FaArrowRight className="checkout-arrow" />
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;