import React, { useState } from 'react';
import { faqs } from '../data';
import bakerImg from '../assets/images/baker.jpg'; 
import { FaPhone, FaEnvelope, FaUser, FaPen, FaPaperPlane, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import './About.css';

const About = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  return (
    <div className="about-page">
      
      {/* 1. HERO SECTION */}
      <section className="founder-hero container">
        <div className="hero-img-wrapper">
           <img src={bakerImg} alt="Sophia the Baker" />
           <div className="floating-badge">
             <span>Est.</span>
             <strong>2018</strong>
           </div>
        </div>

        <div className="hero-content">
          <h5 className="sub-heading">HEAD BAKER & FOUNDER</h5>
          <h1>Meet Sophia</h1>
          <p className="lead-text">
            "I believe that a cake is not just food. It is a memory waiting to happen."
          </p>
          <div className="text-block">
            <p>It started in a small kitchen in 2018. I was tired of corporate life and missed the smell of vanilla. What began as baking for friends turned into a full-time passion.</p>
            <p>We use only locally sourced ingredients. No preservatives. No shortcuts. Just like grandma used to make, but with a modern twist.</p>
          </div>
          <div className="stats-mini-row">
             <div className="stat-item"><strong>5k+</strong><span>Happy Clients</span></div>
             <div className="stat-item"><strong>12</strong><span>Awards Won</span></div>
          </div>
        </div>
      </section>

      {/* 2.  INFO & CONTACT SECTION */}
      <section className="info-section">
        <div className="container">
          <div className="split-layout">
            
            {/* LEFT: FAQ */}
            <div className="faq-column">
              <h5 className="sub-heading">HELP & SUPPORT</h5>
              <h2>Common Questions</h2>
              <p className="section-desc">Everything you need to know before you take the first bite.</p>
              
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div 
                    key={index} 
                    className={`faq-item ${activeQuestion === index ? 'active' : ''}`}
                    onClick={() => toggleQuestion(index)}
                  >
                    <div className="faq-question">
                      <h3>{faq.question}</h3>
                      <span className="toggle-icon">
                        {activeQuestion === index ? <FaChevronUp/> : <FaChevronDown/>}
                      </span>
                    </div>
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT:  CONTACT CARD */}
            <div className="contact-column">
              <div className="contact-card">
                
                <div className="contact-header">
                  <h3>Get in Touch</h3>
                  <p>Have a custom order? Let's chat.</p>
                  
                  <div className="quick-contact-row">
                    <div className="qc-item">
                      <FaPhone className="qc-icon"/> <span>(555) 123-4567</span>
                    </div>
                    <div className="qc-item">
                      <FaEnvelope className="qc-icon"/> <span>hello@sophias.com</span>
                    </div>
                  </div>
                </div>

                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                  {/* Name */}
                  <div className="input-group">
                    <FaUser className="input-icon" />
                    <input type="text" placeholder="Your Name" />
                  </div>

                  {/* Email */}
                  <div className="input-group">
                    <FaEnvelope className="input-icon" />
                    <input type="email" placeholder="Your Email" />
                  </div>

                  {/* Message */}
                  <div className="input-group textarea-group">
                    <FaPen className="input-icon" />
                    <textarea rows="3" placeholder="Tell us about your dream cake..."></textarea>
                  </div>

                  <button className="btn-primary btn-full">
                    <span>Send Message</span>
                    <FaPaperPlane />
                  </button>
                </form>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default About;