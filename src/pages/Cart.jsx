import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaArrowLeft, FaMinus, FaPlus, FaTruck, FaFileInvoiceDollar, FaChevronRight } from 'react-icons/fa';
import emptyCartImg from '../assets/images/empty-cart.png';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  // 1. Calculate Item Total
  const itemTotal = cartItems.reduce((total, item) => {
    const priceNumber = parseFloat(item.price.replace('$', ''));
    return total + (priceNumber * item.quantity);
  }, 0);

  const deliveryFee = 5.00;
  const grandTotal = itemTotal + deliveryFee;

  // 2. AUTO-DELETE LOGIC
  const handleDecrease = (id, currentQty) => {
    if (currentQty === 1) {
      // If quantity is 1, delete the item
      removeFromCart(id);
    } else {
      // Otherwise, just decrease
      decreaseQuantity(id);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty-cart-container">
        <div className="empty-cart-content">
          <img src={emptyCartImg} alt="Empty Cart" className="empty-icon"/>
          <h2>Your Cart is Empty</h2>
          <p>Add some sweetness to your life!</p>
          <Link to="/menu" className="btn-browse">Browse Menu</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-app-wrapper">
      
      {/* HEADER */}
      <div className="cart-header">
        <Link to="/menu" className="back-btn"><FaArrowLeft /></Link>
        <h1>My Cart</h1>
      </div>

      {/* MAIN CONTENT GRID (Desktop: 2 Columns) */}
      <div className="cart-grid-layout">
        
        {/* LEFT COLUMN: Items & Delivery */}
        <div className="cart-left-section">
          
          {/* DELIVERY CARD */}
          <div className="app-card delivery-card">
            <div className="delivery-icon-box">
              <FaTruck />
            </div>
            <div className="delivery-text">
              <h4>Standard Delivery (24 Hrs)</h4>
              <p>Baked fresh & delivered to your door.</p>
            </div>
          </div>

          {/* ITEMS LIST */}
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div className="app-card item-card" key={item.id}>
                {/* Image */}
                <div className="item-img-box">
                  <img src={item.image} alt={item.title} />
                </div>

                {/* Info */}
                <div className="item-details">
                  <h3>{item.title}</h3>
                  <p className="item-unit">{item.category}</p> 
                  <div className="price-row">
                    <span className="current-price">{item.price}</span>
                  </div>
                </div>

                {/* COUNTER (Auto-Delete enabled) */}
                <div className="zepto-counter">
                  <button 
                    onClick={() => handleDecrease(item.id, item.quantity)} 
                    className="counter-btn minus"
                  >
                    <FaMinus />
                  </button>
                  <span className="counter-val">{item.quantity}</span>
                  <button 
                    onClick={() => increaseQuantity(item.id)} 
                    className="counter-btn plus"
                  >
                    <FaPlus />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Bill & Checkout (Sticky on Desktop) */}
        <div className="cart-right-section">
          <div className="app-card bill-card">
            <div className="bill-header">
              <FaFileInvoiceDollar />
              <h3>Bill Summary</h3>
            </div>
            
            <div className="bill-row">
              <span>Item Total</span>
              <span>${itemTotal.toFixed(2)}</span>
            </div>
            <div className="bill-row">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            
            <div className="bill-divider"></div>
            
            <div className="bill-row grand-total">
              <span>To Pay</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>

            {/* DESKTOP CHECKOUT BUTTON (Hidden on Mobile) */}
            <Link to="/payment" className="btn-proceed">
               Place Order <FaChevronRight />
            </Link>
          </div>
        </div>

      </div>
      
      {/* SPACER for Mobile Footer */}
      <div className="footer-spacer"></div>

      {/* MOBILE STICKY FOOTER (Hidden on Desktop) */}
      <div className="sticky-pay-footer mobile-only-flex">
        <div className="pay-info">
          <span className="total-label">TOTAL</span>
          <span className="total-amount">${grandTotal.toFixed(2)}</span>
        </div>
        <Link to="/payment" className="btn-proceed">
           Place Order <FaChevronRight />
        </Link>
      </div>

    </div>
  );
};

export default Cart;