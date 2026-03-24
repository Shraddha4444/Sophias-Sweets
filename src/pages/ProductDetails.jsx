import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { menuItems } from '../menuData';
import { FaArrowLeft, FaStar, FaClock, FaLeaf, FaShoppingCart, FaMinus, FaPlus } from 'react-icons/fa';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, cartItems, increaseQuantity, decreaseQuantity } = useCart();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const found = menuItems.find((item) => String(item.id) === String(id));
    setProduct(found);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="loading">Loading...</div>;

  const cartItem = cartItems.find((item) => String(item.id) === String(product.id));
  const quantity = cartItem ? cartItem.quantity : 0;

  // Reusable Counter/Button Component to avoid code duplication
  const ActionButtons = () => (
    <div className="action-wrapper">
      {quantity === 0 ? (
        <button className="btn-big-add" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      ) : (
        <div className="big-counter">
          <button onClick={() => decreaseQuantity(product.id)}><FaMinus /></button>
          <span>{quantity} in Cart</span>
          <button onClick={() => increaseQuantity(product.id)}><FaPlus /></button>
        </div>
      )}
    </div>
  );

  return (
    <div className="product-page">
      
      {/* 1. HEADER (Back Button) */}
      <div className="product-header">
        <Link to="/menu" className="icon-btn back-btn">
          <FaArrowLeft />
        </Link>
      </div>

      {/* 2. PRODUCT IMAGE */}
      <div className="product-hero">
        <img src={product.image} alt={product.title} />
      </div>

      {/* 3. DETAILS CONTAINER */}
      <div className="product-info-container">
        
        {/* Title (Clean - No Ratings/Time) */}
        <div className="info-header">
          <span className="product-cat">{product.category}</span>
          <h1>{product.title}</h1>
        </div>

        {/* Price Section */}
        <div className="price-section">
           <span className="current-price">{product.price}</span>
        </div>

        <hr className="divider" />

        {/* Description */}
        <div className="description-section">
          <h3>Description</h3>
          <p>{product.desc || "A delicious handcrafted treat made with organic ingredients and love. Perfect for any occasion."}</p>
        </div>

        {/* Ingredients */}
        <div className="ingredients-section">
           <h3>Ingredients</h3>
           <p>Organic Flour • Cane Sugar • Farm Eggs • Vanilla Extract • Sea Salt</p>
           <div className="diet-tag">
             <FaLeaf /> 100% Natural
           </div>
        </div>

        {/* --- DESKTOP ACTION (Hidden on Mobile) --- */}
        <div className="desktop-action-container">
           <ActionButtons />
        </div>

        <div className="footer-spacer"></div>
      </div>

      {/* 4. STICKY FOOTER (Mobile Only) */}
      <div className="sticky-product-footer">
        {/* Mini Cart Button */}
        <Link to="/cart" className="mini-cart-btn">
           <div className="cart-icon-wrapper">
             <FaShoppingCart />
             {cartItems.length > 0 && <span className="mini-badge">{cartItems.length}</span>}
           </div>
           <span>Cart</span>
        </Link>

        {/* Main Button */}
        <ActionButtons />
      </div>
    </div>
  );
};

export default ProductDetails;