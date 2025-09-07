import React from 'react';
import './About.css';
import aboutImage from '../assets/images/portfolio_img.jpeg'; // Import your about image

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm Neel Vankar, a 19-year-old aspiring Data Scientist currently in my 3rd year of 
              B.Tech in Computer Science Engineering from Vadodara, Gujarat, India.
            </p>
            <p>
              My passion lies in leveraging data to solve real-world problems. I'm particularly 
              interested in machine learning, deep learning, natural language processing, and 
              statistical analysis.
            </p>
            <p>
              When I'm not coding or studying, I enjoy writing technical blogs on Medium to share 
              my knowledge and experiences with the community. I believe in continuous learning 
              and staying updated with the latest advancements in technology.
            </p>
            <div className="about-details">
              <div className="detail-item">
                <strong>Age:</strong>
                <span>19</span>
              </div>
              <div className="detail-item">
                <strong>Location:</strong>
                <span>Vadodara, Gujarat, India</span>
              </div>
              <div className="detail-item">
                <strong>Education:</strong>
                <span>B.Tech in Computer Science Engineering (3rd Year)</span>
              </div>
              <div className="detail-item">
                <strong>Interests:</strong>
                <span>Data Science, Machine Learning, NLP, AI</span>
              </div>
            </div>
            <a href="/resume.pdf" className="btn" target="_blank" rel="noopener noreferrer">
              Download Resume
            </a>
          </div>
          <div className="about-image">
            <div className="image-container">
              <img src={aboutImage} alt="Neel Vankar" className="about-profile-image" />
              <div className="image-frame"></div>
              <div className="floating-elements">
                <div className="floating-element element-1">ML</div>
                <div className="floating-element element-2">AI</div>
                <div className="floating-element element-3">NLP</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;