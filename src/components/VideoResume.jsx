import React, { useState } from 'react';
import './VideoResume.css';

const VideoResume = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section id="video-resume" className="video-resume section">
      <div className="container">
        <h2 className="section-title">Video Resume</h2>
        <div className="video-container">
          <div className="video-wrapper">
            {isPlaying ? (
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/VIDEO_ID"
                title="Video Resume"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="video-placeholder">
                <div className="play-button" onClick={togglePlay}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="video-poster">
                  <img src="/video-poster.jpg" alt="Video Resume Thumbnail" />
                </div>
              </div>
            )}
          </div>
          <div className="video-content">
            <h3>My Professional Journey</h3>
            <p>
              In this video, I share my journey into data science, my educational background, 
              projects I've worked on, and my career aspirations. Watch to learn more about 
              my passion for technology and data-driven solutions.
            </p>
            <div className="video-details">
              <div className="detail">
                <strong>Duration:</strong>
                <span>3:45 minutes</span>
              </div>
              <div className="detail">
                <strong>Category:</strong>
                <span>Professional Introduction</span>
              </div>
              <div className="detail">
                <strong>Recorded:</strong>
                <span>September 2023</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoResume;