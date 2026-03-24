import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js"; 
import { FaArrowLeft, FaGoogle, FaCreditCard, FaMoneyBillWave, FaCheckCircle, FaPaypal } from 'react-icons/fa';
import './Payment.css';

const Payment = () => {
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('upi'); 
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); //  Controls the Success Screen

  // --- Calculations ---
  const itemTotal = cartItems.reduce((total, item) => {
    const priceNumber = parseFloat(item.price.replace('$', ''));
    return total + (priceNumber * item.quantity);
  }, 0);
  const deliveryFee = 5.00;
  const grandTotal = itemTotal + deliveryFee;

  // --- Unified Success Handler ---
  const handlePaymentSuccess = (payerName = "Valued Customer") => {
    setIsProcessing(false);
    setShowSuccess(true); // Show the beautiful modal
    
    // Redirect after 3 seconds so they can read the message
    setTimeout(() => {
      navigate('/'); 
    }, 3000);
  };

  // --- Logic for Manual Payments (Cash, Card, UPI) ---
  const handleManualPayment = () => {
    setIsProcessing(true);
    // Simulate API call delay
    setTimeout(() => {
      handlePaymentSuccess();
    }, 1500);
  };

  return (
    <PayPalScriptProvider options={{ "client-id": "AbIo4jRLKuD1IQC60eY3xuKzdcK_7bPQ7zl0hcFSERRBpqiKC5ena3GRESw23qoN1Jfg5FPPYcGze-RR" }}> 
      <div className="payment-page">
        
        {/* HEADER */}
        <div className="payment-header">
          <button onClick={() => navigate(-1)} className="back-btn"><FaArrowLeft /></button>
          <div className="header-title">
            <h1>Payment Options</h1>
          </div>
        </div>

        {/* MAIN LAYOUT CONTAINER (Grid on Desktop) */}
        <div className="payment-container">
          
          {/* LEFT COLUMN: Payment Methods */}
          <div className="payment-left-section">
            <div className="section-label">Recommended</div>
            
            {/* UPI */}
            <div className={`payment-card ${selectedMethod === 'upi' ? 'selected' : ''}`} onClick={() => setSelectedMethod('upi')}>
              <div className="method-icon google-pay"><FaGoogle /></div>
              <div className="method-info">
                <h3>Google Pay / UPI</h3>
                <p>Fast & Secure payment</p>
              </div>
              <div className="radio-circle">
                {selectedMethod === 'upi' && <div className="radio-dot"></div>}
              </div>
            </div>

            {/* PayPal */}
            <div className="section-label">International</div>
            <div className={`payment-card ${selectedMethod === 'paypal' ? 'selected' : ''}`} onClick={() => setSelectedMethod('paypal')}>
              <div className="method-icon paypal-icon"><FaPaypal /></div>
              <div className="method-info">
                <h3>PayPal</h3>
                <p>Pay with your PayPal Wallet</p>
              </div>
              <div className="radio-circle">
                {selectedMethod === 'paypal' && <div className="radio-dot"></div>}
              </div>
            </div>

            {/* Cards */}
            <div className="section-label">Cards</div>
            <div className={`payment-card ${selectedMethod === 'card' ? 'selected' : ''}`} onClick={() => setSelectedMethod('card')}>
              <div className="method-icon card-icon"><FaCreditCard /></div>
              <div className="method-info">
                <h3>Credit / Debit Cards</h3>
                <p>Visa, Mastercard</p>
              </div>
              <div className="radio-circle">
                {selectedMethod === 'card' && <div className="radio-dot"></div>}
              </div>
            </div>

            {/* Cash */}
            <div className="section-label">Cash</div>
            <div className={`payment-card ${selectedMethod === 'cod' ? 'selected' : ''}`} onClick={() => setSelectedMethod('cod')}>
              <div className="method-icon cash-icon"><FaMoneyBillWave /></div>
              <div className="method-info">
                <h3>Cash on Delivery</h3>
                <p>Pay upon arrival</p>
              </div>
              <div className="radio-circle">
                {selectedMethod === 'cod' && <div className="radio-dot"></div>}
              </div>
            </div>

            <div className="footer-spacer"></div>
          </div>

          {/* RIGHT COLUMN: Bill Card (Desktop Only) */}
          <div className="desktop-only-section">
            <div className="desktop-bill-card">
              <div className="bill-row">
                <span>To Pay</span>
                <span className="grand-total">${grandTotal.toFixed(2)}</span>
              </div>
              <div className="bill-divider"></div>
              
              {/* Desktop Button Logic */}
              {selectedMethod === 'paypal' ? (
                 <PayPalButtons 
                   style={{ layout: "horizontal", height: 45 }}
                   createOrder={(data, actions) => {
                     return actions.order.create({
                         purchase_units: [{ amount: { currency_code: "USD", value: grandTotal.toFixed(2) } }]
                     });
                   }}
                   onApprove={(data, actions) => {
                     return actions.order.capture().then((details) => {
                         // Call  beautiful success function instead of alert
                         handlePaymentSuccess(details.payer.name.given_name);
                     });
                   }}
                 />
              ) : (
                <button className="btn-pay" onClick={handleManualPayment} disabled={isProcessing}>
                  {isProcessing ? 'Processing...' : `Pay $${grandTotal.toFixed(2)}`}
                </button>
              )}
            </div>
          </div>

        </div>

        {/* MOBILE FOOTER (Sticky) */}
        <div className="payment-footer">
          {selectedMethod === 'paypal' ? (
             <div style={{ width: '100%' }}>
               <PayPalButtons 
                 style={{ layout: "horizontal", height: 48 }}
                 createOrder={(data, actions) => {
                   return actions.order.create({
                       purchase_units: [{ amount: { currency_code: "USD", value: grandTotal.toFixed(2) } }]
                   });
                 }}
                 onApprove={(data, actions) => {
                   return actions.order.capture().then((details) => {
                       // Call our beautiful success function instead of alert
                       handlePaymentSuccess(details.payer.name.given_name);
                   });
                 }}
               />
             </div>
          ) : (
            <button className="btn-pay" onClick={handleManualPayment} disabled={isProcessing}>
              {isProcessing ? 'Processing...' : `Pay $${grandTotal.toFixed(2)}`}
            </button>
          )}
        </div>

        {/* --- THE  SUCCESS OVERLAY --- */}
        {showSuccess && (
          <div className="success-overlay">
            <div className="success-modal">
              <div className="success-icon-wrapper">
                <FaCheckCircle className="success-icon-animated" />
              </div>
              <h2>Payment Successful!</h2>
              <p>Thank you for your order.</p>
              
              <div className="success-details">
                <div className="detail-row">
                  <span>Amount Paid</span>
                  <strong>${grandTotal.toFixed(2)}</strong>
                </div>
                <div className="detail-row">
                  <span>Method</span>
                  <strong style={{textTransform: 'uppercase'}}>{selectedMethod}</strong>
                </div>
              </div>

              <p className="redirect-msg">Redirecting to home...</p>
            </div>
          </div>
        )}

      </div>
    </PayPalScriptProvider>
  );
};

export default Payment;