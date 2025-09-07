import React from 'react';
import './skills.css';

const Skills = () => {
  const skills = [
    { name: 'Machine Learning', level: 85 },
    { name: 'Statistics', level: 80 },
    { name: 'Deep Learning', level: 75 },
    { name: 'Natural Language Processing', level: 70 },
    { name: 'Python', level: 90 },
    { name: 'Data Analysis', level: 85 },
    { name: 'Data Visualization', level: 80 },
    { name: 'SQL', level: 75 },
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-content">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-header">
                <h3 className="skill-name">{skill.name}</h3>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;