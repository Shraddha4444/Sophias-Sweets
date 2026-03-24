import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { recipes } from '../data';
import { FaArrowLeft, FaClock, FaUtensils } from 'react-icons/fa';
import './RecipePost.css';

const RecipePost = () => {
  const { id } = useParams();
  const post = recipes.find(p => p.id === parseInt(id));

  // Scroll to top when page opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return <div className="container" style={{padding:'5rem', textAlign:'center'}}>Article not found</div>;
  }

  return (
    <div className="recipe-post-page">
      <div className="container blog-container">
        
        {/* 1. TOP NAV */}
        <div className="post-nav">
          <Link to="/" className="back-btn">
            <FaArrowLeft /> 
          </Link>
        </div>

        {/* 2. HEADER SECTION (Minimalist) */}
        <div className="post-header">
          <span className="post-date">{post.date}</span>
          <h1 className="post-title">{post.title}</h1>
          <div className="post-meta">
            <span><FaClock /> 5 min read</span>
            <span>|</span>
            <span>By Sophia</span>
          </div>
        </div>

        {/* 3. FEATURED IMAGE (Clean & Rounded) */}
        <div className="post-image-wrapper">
          <img src={post.image} alt={post.title} />
        </div>

        {/* 4. CONTENT BODY */}
        <div className="post-body">
          <p className="lead-text">{post.desc}</p>
          
          <div className="divider"></div>

          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* 5. RECIPE CARD  */}
        <div className="recipe-card-widget">
          <h3><FaUtensils /> Ingredients</h3>
          <ul>
            {post.ingredients.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default RecipePost;