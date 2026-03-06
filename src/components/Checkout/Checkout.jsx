import React, { useState } from 'react';
import { FaCheck, FaTruck, FaCreditCard, FaMapMarkerAlt, FaUser, FaEnvelope, FaPhone, FaLock, FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import './Checkout.css';

const Checkout = ({ onBack }) => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    saveInfo: false
  });

  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 15.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNextStep = () => {
    setStep(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = () => {
    // Simulate order placement
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="checkout-container">
        <div className="order-success">
          <div className="success-animation">
            <div className="success-circle">
              <FaCheck className="success-icon" />
            </div>
          </div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for your purchase. Your order has been confirmed.</p>
          <div className="order-details">
            <div className="order-number">
              Order #: ORD-{Math.floor(Math.random() * 1000000)}
            </div>
            <p>A confirmation email has been sent to {formData.email}</p>
          </div>
          <button className="continue-shopping" onClick={onBack}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      {/* Checkout Header */}
      <div className="checkout-header">
        <button className="back-btn" onClick={onBack}>
          <FaArrowLeft /> Back to Cart
        </button>
        <h1>Checkout</h1>
        <div className="secure-badge">
          <FaLock /> Secure Checkout
        </div>
      </div>

      {/* Progress Steps */}
      <div className="checkout-progress">
        <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
          <div className="step-indicator">
            {step > 1 ? <FaCheck /> : '1'}
          </div>
          <span>Shipping</span>
        </div>
        <div className={`progress-line ${step >= 2 ? 'active' : ''}`}></div>
        <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
          <div className="step-indicator">
            {step > 2 ? <FaCheck /> : '2'}
          </div>
          <span>Payment</span>
        </div>
        <div className={`progress-line ${step >= 3 ? 'active' : ''}`}></div>
        <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
          <div className="step-indicator">3</div>
          <span>Review</span>
        </div>
      </div>

      <div className="checkout-content">
        {/* Main Checkout Form */}
        <div className="checkout-form">
          {step === 1 && (
            <div className="form-step fade-in">
              <h2>
                <FaMapMarkerAlt className="step-icon" />
                Shipping Information
              </h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="First Name"
                  />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Last Name"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="youremail@gmail.com"
                />
                <FaEnvelope className="input-icon" />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="enter phone number"
                />
                <FaPhone className="input-icon" />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="address line"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder=" your city"
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="state"
                  />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    placeholder="10001"
                  />
                </div>
              </div>

              <div className="form-group checkbox">
                <label>
                  <input
                    type="checkbox"
                    name="saveInfo"
                    checked={formData.saveInfo}
                    onChange={handleInputChange}
                  />
                  <span className="checkmark"></span>
                  Save this information for next time
                </label>
              </div>

              <div className="form-actions">
                <button className="next-btn" onClick={handleNextStep}>
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="form-step fade-in">
              <h2>
                <FaCreditCard className="step-icon" />
                Payment Information
              </h2>

              <div className="payment-methods">
                <div className="payment-method active">
                  <input type="radio" name="payment" id="card" checked readOnly />
                  <label htmlFor="card">Credit/Debit Card</label>
                </div>
                <div className="payment-method disabled">
                  <input type="radio" name="payment" id="paypal" disabled />
                  <label htmlFor="paypal">PayPal (Coming Soon)</label>
                </div>
              </div>

              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
              </div>

              <div className="form-group">
                <label>Name on Card</label>
                <input
                  type="text"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleInputChange}
                  placeholder="Your Name "
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    name="expiry"
                    value={formData.expiry}
                    onChange={handleInputChange}
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    placeholder="123"
                    maxLength="3"
                  />
                </div>
              </div>

              <div className="payment-security">
                <FaLock className="security-icon" />
                <span>Your payment information is encrypted and secure</span>
              </div>

              <div className="form-actions">
                <button className="prev-btn" onClick={handlePrevStep}>
                  Back to Shipping
                </button>
                <button className="next-btn" onClick={handleNextStep}>
                  Review Order
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-step fade-in">
              <h2>Review Your Order</h2>

              <div className="review-section">
                <div className="review-header">
                  <h3>Shipping Address</h3>
                  <button className="edit-btn" onClick={handlePrevStep}>Edit</button>
                </div>
                <div className="review-content">
                  <p>{formData.firstName} {formData.lastName}</p>
                  <p>{formData.address}</p>
                  <p>{formData.city}, {formData.state} {formData.zipCode}</p>
                  <p>{formData.email}</p>
                  <p>{formData.phone}</p>
                </div>
              </div>

              <div className="review-section">
                <div className="review-header">
                  <h3>Payment Method</h3>
                  <button className="edit-btn" onClick={() => setStep(2)}>Edit</button>
                </div>
                <div className="review-content">
                  <p>Card ending in {formData.cardNumber?.slice(-4) || '****'}</p>
                </div>
              </div>

              <div className="review-section">
                <h3>Order Items</h3>
                <div className="order-items">
                  {cartItems.map(item => (
                    <div key={item.id} className="review-item">
                      <img src={item.image} alt={item.name} />
                      <div className="item-info">
                        <h4>{item.name}</h4>
                        <p>Qty: {item.quantity}</p>
                      </div>
                      <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-actions">
                <button className="place-order-btn" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <img src={item.image} alt={item.name} />
                <div className="summary-item-info">
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>
                <span className="summary-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>Rs.{subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              {shipping === 0 ? (
                <span className="free">FREE</span>
              ) : (
                <span>Rs.{shipping.toFixed(2)}</span>
              )}
            </div>
            <div className="summary-row">
              <span>Tax (8%)</span>
              <span>Rs.{tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>Rs.{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="delivery-estimate">
            <FaTruck className="truck-icon" />
            <div>
              <span>Estimated Delivery</span>
              <small>March 10-15, 2026</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;