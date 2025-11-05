
import React, { useState } from 'react';
import './Skills.css';
import { FaPython, FaReact, FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaGitAlt } from 'react-icons/fa';
import { SiDjango, SiMysql } from 'react-icons/si';

const skillsData = [
  { 
    name: 'Python', 
    icon: <FaPython />, 
    level: 90, 
    description: 'Building robust and scalable backend systems and data-driven applications with clean, efficient Python code.' 
  },
  { 
    name: 'Django', 
    icon: <SiDjango />, 
    level: 85, 
    description: 'Developing secure and feature-rich web applications using the Django framework, following best practices for rapid development.' 
  },
  { 
    name: 'React JS', 
    icon: <FaReact />, 
    level: 90, 
    description: 'Creating dynamic and responsive user interfaces with the React library, leveraging its component-based architecture for reusable UI elements.' 
  },
  { 
    name: 'HTML', 
    icon: <FaHtml5 />, 
    level: 95, 
    description: 'Structuring web content with semantic HTML5 to ensure accessibility and a solid foundation for styling and interactivity.' 
  },
  { 
    name: 'CSS', 
    icon: <FaCss3Alt />, 
    level: 90, 
    description: 'Styling modern and visually appealing web pages with advanced CSS, including Flexbox, Grid, and responsive design techniques.' 
  },
  { 
    name: 'JavaScript', 
    icon: <FaJs />, 
    level: 85, 
    description: 'Enhancing user experiences with interactive and dynamic features using modern JavaScript (ES6+).' 
  },
  { 
    name: 'Database', 
    icon: <FaDatabase />, 
    level: 80, 
    description: 'Designing and managing databases to ensure data integrity, performance, and reliability for web applications.' 
  },
  { 
    name: 'MySQL', 
    icon: <SiMysql />, 
    level: 85, 
    description: 'Utilizing MySQL for relational database management, writing efficient queries and ensuring data consistency.' 
  },
  { 
    name: 'Version Control', 
    icon: <FaGitAlt />, 
    level: 90, 
    description: 'Managing codebases effectively with Git, including branching, merging, and collaborating with teams on platforms like GitHub.' 
  },
  { 
    name: 'REST-API', 
    icon: <i className="fas fa-cloud"></i>, 
    level: 90, 
    description: 'Designing and consuming RESTful APIs to facilitate communication between client-side and server-side applications.' 
  },
  { 
    name: 'OOPs', 
    icon: <i className="fas fa-braille"></i>, 
    level: 85, 
    description: 'Applying Object-Oriented Programming principles to write modular, reusable, and maintainable code.' 
  },
];

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(skillsData[0]);

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">Technical Skillset</h2>
        <div className="skills-layout">
          <div className="skills-list-panel">
            {skillsData.map((skill, index) => (
              <div 
                className={`skill-list-item ${activeSkill.name === skill.name ? 'active' : ''}`}
                key={index}
                onClick={() => setActiveSkill(skill)}
              >
                <div className="skill-list-icon">{skill.icon}</div>
                <span className="skill-list-name">{skill.name}</span>
              </div>
            ))}
          </div>
          <div className="skill-details-panel">
            {activeSkill && (
                <div className="skill-details-content">
                    <div className="skill-details-icon">{activeSkill.icon}</div>
                    <h3 className="skill-details-name">{activeSkill.name}</h3>
                    <div className="skill-level-bar-container">
                        <div className="skill-level-bar" style={{ width: `${activeSkill.level}%` }}>
                        </div>
                    </div>
                    <p className="skill-level-percent">{activeSkill.level}% Proficient</p>
                    <p className="skill-description">{activeSkill.description}</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
