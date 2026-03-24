import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar'; 
import Footer from './components/Footer';


import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import RecipePost from './pages/RecipePost';  
import { CartProvider } from './context/CartContext';
import Payment from './pages/Payment';


function App() {
  return (
    <CartProvider> {/* <--- WRAP EVERYTHING HERE */}
    <Router>
      <div className="App">
        {/* Navbar stays visible on ALL pages */}
        <Navbar /> 

        <main style={{ marginTop: '80px', minHeight: '80vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/recipe/:id" element={<RecipePost />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>
        </main>

        {/* Footer stays visible on ALL pages */}
        <Footer />
      </div>
    </Router>
    </CartProvider>
  );
}

export default App;