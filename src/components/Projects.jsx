import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Sentiment Analysis Tool',
      description: 'A machine learning model that analyzes text sentiment using NLP techniques with an accuracy of 89%.',
      technologies: ['Python', 'NLTK', 'TensorFlow', 'Flask'],
      github: '#',
      demo: '#'
    },
    {
      id: 2,
      title: 'Predictive Sales Analytics',
      description: 'A data analysis project that predicts future sales trends based on historical data.',
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib'],
      github: '#',
      demo: '#'
    },
    {
      id: 3,
      title: 'Image Classification CNN',
      description: 'Deep learning model for image classification using convolutional neural networks.',
      technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV'],
      github: '#',
      demo: '#'
    },
    {
      id: 4,
      title: 'Customer Segmentation',
      description: 'Unsupervised learning project to segment customers based on purchasing behavior.',
      technologies: ['Python', 'Scikit-learn', 'K-means', 'PCA'],
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} className="project-link">GitHub</a>
                <a href={project.demo} className="project-link">Live Demo</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;