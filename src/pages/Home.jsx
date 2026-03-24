import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { menuItems } from '../menuData';
import { reviews } from '../data.jsx';
import { FaArrowRight, FaStar, FaQuoteLeft, FaUtensils } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  
  const heroImages = [
    menuItems[0].image, // Strawberry Cake
    menuItems[1].image, // Chocolate Cake
    menuItems[2].image  // Vanilla/Other Cake
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Change every 4 seconds
    return () => clearInterval(interval); 
  }, [heroImages.length]);

  // --- RECIPE DATA ---
  const recipes = [
    {
      id: 1,
      title: "The Secret to Fluffy Sponges",
      desc: "Why room temperature eggs are the game-changer you didn't know you needed.",
      image: menuItems[0].image, 
      date: "Oct 12, 2026"
    },
    {
      id: 2,
      title: "Vegan Baking 101",
      desc: "How we create rich, moist textures without using a single drop of dairy.",
      image: menuItems[4].image, 
      date: "Nov 05, 2026"
    },
    {
      id: 3,
      title: "Our Organic Vanilla Journey",
      desc: "We traveled to Madagascar to find the perfect bean. Here is the story.",
      image: menuItems[2].image,
      date: "Dec 01, 2026"
    }
  ];

  return (
    <div className="home-page">
      
      {/* 1. HERO SECTION (SLIDESHOW ENABLED) */}
      <section className="hero-section">
        
        <div className="hero-text-wrapper">
          <span className="est-date">EST. 2018</span>
          <h1>Handcrafted Sweets For Life's Moments</h1>

          {/* --- MOBILE SLIDESHOW (Sandwich Mode) --- */}
          <div className="mobile-cake-container">
            {/* We use the currentImageIndex here so mobile sees the slideshow too! */}
            <img 
              key={currentImageIndex} 
              src={heroImages[currentImageIndex]} 
              alt="Delicious Cake" 
              className="mobile-cake-img fade-in-animation" 
            />
          </div>
          

          <p>
            Just like a good story, every cake has a beginning. Ours starts with organic flour, farm-fresh eggs, and passion.
          </p>
          
          <div className="hero-buttons">
            <Link to="/menu" className="btn-primary">
              <span>Browse Menu</span>
              <FaArrowRight style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>

        {/* --- DESKTOP SLIDESHOW (Side Mode) --- */}
        <div className="desktop-cake-container">
          <img 
            key={currentImageIndex}
            src={heroImages[currentImageIndex]} 
            alt="Delicious Cake" 
            className="hero-img fade-in-animation" 
          />
        </div>

      </section>

      {/* 2. HOW IT WORKS */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header center-header">
            <h5 className="sub-heading">SIMPLE & SWEET</h5>
            <h2>How It Works</h2>
            <p>From our oven to your doorstep in 3 simple steps.</p>
          </div>
          
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <h3>Choose Your Treat</h3>
              <p>Browse our menu and select your favorite handcrafted sweet.</p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <h3>We Bake it Fresh</h3>
              <p>Our bakers start working immediately using organic ingredients.</p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <h3>Delivered to You</h3>
              <p>Receive your package within 24 hours, fresh and ready to eat.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RECIPES SECTION */}
      <section className="recipes-section">
        <div className="container">
          <div className="section-header">
            <h5 className="sub-heading">FROM THE KITCHEN</h5>
            <h2>Baking Secrets</h2>
            <p>Tips, tricks, and stories behind our favorite flavors.</p>
          </div>

          <div className="recipes-grid">
            {recipes.map((item) => (
              <div className="recipe-card" key={item.id}>
                <div className="recipe-img-container">
                  <img src={item.image} alt={item.title} />
                  <div className="recipe-overlay">
                    <FaUtensils />
                  </div>
                </div>
                <div className="recipe-content">
                  <span className="recipe-date">{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <Link to={`/recipe/${item.id}`} className="read-btn">
                    Read Article <FaArrowRight style={{ fontSize: '0.8rem' }} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REVIEWS SECTION */}
      <section className="reviews-section">
        <div className="container">
          <div className="section-header center-header">
            <h5 className="sub-heading">TESTIMONIALS</h5>
            <h2>Sweet Words</h2>
            <p>What our happy customers are saying.</p>
          </div>
          <div className="reviews-grid">
             {reviews && reviews.length > 0 ? (
                reviews.map((review) => (
                  <div className="review-card" key={review.id}>
                    <FaQuoteLeft className="quote-icon" />
                    <div className="stars">
                      {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                    </div>
                    <p>"{review.text}"</p>
                    <h4>— {review.name}</h4>
                  </div>
                ))
             ) : (
               <p>No reviews yet.</p>
             )}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;