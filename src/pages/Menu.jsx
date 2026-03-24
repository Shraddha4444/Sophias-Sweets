import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { FaMinus, FaPlus } from 'react-icons/fa';
import './Menu.css';
import { menuItems } from '../menuData'; 
import { Link } from 'react-router-dom';

const Menu = () => {
  const { cartItems, addToCart, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  // 1. STATE FOR FILTERING
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Cakes", "Pastries", "Cookies", "Vegan"];

  // 2. FILTER LOGIC
  const filteredItems = activeCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  // Helper: Get Quantity
  const getItemQuantity = (id) => {
    if (!cartItems) return 0; 
    const item = cartItems.find((i) => String(i.id) === String(id));
    return item ? item.quantity : 0;
  };

  // Helper: Handle Decrease
  const handleDecrease = (id, currentQty) => {
    if (currentQty === 1) {
      removeFromCart(id);
    } else {
      decreaseQuantity(id);
    }
  };

  // Helper: Handle Add
  const handleAdd = (item) => {
    if (addToCart) {
      addToCart(item);
    } else {
      increaseQuantity(item.id);
    }
  };

  return (
    <div className="menu-page">
      {/* HEADER */}
      <div className="menu-header">
        <div className="sub-heading">OUR COLLECTION</div>
        <h1>Handcrafted Delights</h1>
        <p>Baked fresh daily with organic ingredients.</p>
      </div>

      {/* FILTER PILLS */}
      <div className="filter-container">
        {categories.map((cat) => (
          <button 
            key={cat}
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      
      {/* MENU GRID */}
      <div className="menu-grid">
        {filteredItems.map((item) => {
          const quantity = getItemQuantity(item.id);

          return (
            <div className="menu-card" key={item.id}>
              
              {/* --- LINK 1: CLICKABLE IMAGE --- */}
              <Link to={`/product/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card-img-box">
                  <img src={item.image} alt={item.title} />
                  {(item.tag || item.category === 'Cakes') && (
                     <span className="menu-badge">{item.tag || 'Best Seller'}</span>
                  )}
                </div>
              </Link>

              <div className="card-content">
                {/* --- LINK 2: CLICKABLE TITLE & DESC --- */}
                <Link to={`/product/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="card-info">
                     <h3>{item.title}</h3>
                  </div>
                  <p className="card-desc">{item.desc || item.category}</p>
                </Link>
                
                {/* --- ACTION AREA (NO LINK HERE) --- */}
                
                <div className="card-action">
                  <span className="price">{item.price}</span>

                  {quantity === 0 ? (
                    <button 
                      className="btn-add-outlined"
                      onClick={() => handleAdd(item)} 
                    >
                      ADD
                    </button>
                  ) : (
                    <div className="smart-counter">
                      <button className="cnt-btn" onClick={() => handleDecrease(item.id, quantity)}>
                        <FaMinus />
                      </button>
                      <span className="cnt-val">{quantity}</span>
                      <button className="cnt-btn" onClick={() => increaseQuantity(item.id)}>
                        <FaPlus />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Menu;