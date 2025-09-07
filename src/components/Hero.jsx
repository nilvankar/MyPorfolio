import React from 'react';
import './Hero.css';
import heroImage from '../assets/images/portfolio_img.jpeg';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="text-primary">Neel Vankar</span>
            </h1>
            <h2 className="hero-subtitle">Aspiring Data Scientist</h2>
            <p className="hero-description">
              I'm a 19-year-old software enthusiast currently pursuing B.Tech in Computer Science 
              Engineering. Passionate about machine learning, statistics, deep learning, and NLP.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <img src={heroImage} alt="Neel Vankar" className="profile-image" />
              <div className="image-border"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;