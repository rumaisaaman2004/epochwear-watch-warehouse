import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import ProductList from './components/ProductList/ProductList';
import Cart from './components/Cart/Cart';
import Checkout from './components/Checkout/Checkout';
import { useCart } from './context/CartContext';

function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showCheckout, setShowCheckout] = useState(false);
  const { isCartOpen, setIsCartOpen } = useCart();

  return (
    <div className="app">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <div className="main-container">
        <Sidebar onCategoryChange={setActiveCategory} />
        <div className="content-area">
          {showCheckout ? (
            <Checkout onBack={() => setShowCheckout(false)} />
          ) : (
            <ProductList category={activeCategory} />
          )}
        </div>
      </div>
      
      {isCartOpen && (
        <Cart 
          onClose={() => setIsCartOpen(false)} 
          onCheckout={() => {
            setIsCartOpen(false);
            setShowCheckout(true);
          }}
        />
      )}
      
      <footer className="footer">
        <p>Powered by U Devs | EpochWear - Timeless Elegance</p>
      </footer>
    </div>
  );
}

export default App;