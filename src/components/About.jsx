
import React from 'react';
import './About.css';
import FadeInSection from './FadeInSection';

const About = () => {
  return (
    <FadeInSection>
      <section id="about" className="about-section">
        <div className="container about-container">
          <div className="about-content">
            <h2 className="section-title">About Me</h2>
            <p className="about-text">
              My name is Om Prakash, but you can simply call me Om.
            </p>
            <p className="about-text">
              I am a passionate Full Stack Developer with a strong foundation in both front-end and back-end technologies. With a solid background in Python, HTML, CSS, and React.js, I excel at creating dynamic, user-friendly websites and applications. My expertise extends to using frameworks like Django for backend development and React for building interactive and responsive user interfaces.
            </p>
            <p className="about-text">
              I thrive on problem-solving and am always eager to learn new technologies to build scalable and optimized solutions. My goal is to deliver high-quality projects across the full stack and contribute to a forward-thinking team.
            </p>
          </div>
          <div className="about-details">
            <div className="about-card">
              <h3 className="about-card-title">Interests & Focus</h3>
              <ul className="about-list">
                <li>Full Stack Development</li>
                <li>Building RESTful APIs with Django REST Framework</li>
                <li>Creating interactive UIs with React.js</li>
                <li>Database Design and Optimization</li>
                <li>Version Control with Git</li>
              </ul>
            </div>
            <div className="about-card">
              <h3 className="about-card-title">Background</h3>
              <p className="about-text">
                I recently completed my Bachelor of Technology (B.Tech) and have practical experience from an internship and a Python Full Stack training program, which have equipped me with a strong set of technical skills for the industry.
              </p>
            </div>
          </div>
        </div>
      </section>
    </FadeInSection>
  );
}

export default About;
