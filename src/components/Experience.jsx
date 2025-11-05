
import React, { useState } from 'react';
import './Experience.css';

const experienceData = [
  {
    title: 'Python Full Stack Mentor',
    company: 'Code Squadz Pvt Ltd',
    location: 'Noida',
    date: 'August 2024 – Feb 2025',
    description: [
      'Training students in a 6-month Python Full Stack Development program.',
      'Mentoring on backend & frontend project building.',
      'Guiding real-world project development workflows.',
    ],
    tags: ['Python', 'Django', 'REST API', 'React.js'],
  },
  {
    title: 'Web Development Intern',
    company: 'Abris Softech',
    location: 'Remote',
    date: 'March 2023 – May 2023',
    description: [
      'Gained hands-on experience in developing web applications using Python and Django.',
      'Collaborated with the team on various projects, contributing to both front-end and back-end development.',
    ],
    tags: ['Python', 'Django', 'React', 'HTML', 'CSS', 'JS'],
  },
];

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="experience" className="experience-section">
      <h2 className="section-title">Where I've Worked</h2>
      <div className="experience-container">
        <div className="experience-tabs">
          {experienceData.map((exp, index) => (
            <button
              key={index}
              className={`tab-item ${index === activeTab ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              {exp.company}
            </button>
          ))}
        </div>

        <div className="experience-content">
          {experienceData.map((exp, index) => (
            <div key={index} className={`content-panel ${index === activeTab ? 'active' : ''}`}>
              <h3 className="experience-title">
                {exp.title} <span className="company-name">@ {exp.company}</span>
              </h3>
              <p className="experience-date">{exp.date}</p>
              <ul className="experience-description">
                {exp.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
