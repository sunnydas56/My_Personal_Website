
import React from 'react';
import './Projects.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
  {
    title: 'Weather Forecast Web Application',
    description: 'A responsive weather app using the OpenWeatherMap API to deliver real-time weather data. The clean, user-friendly interface is built with Python and Django, providing a seamless experience for checking weather conditions anywhere.',
    tags: ['Python', 'Django', 'REST API', 'HTML/CSS'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Smart Waste Management System',
    description: 'An innovative system to streamline urban waste collection. It allows users to schedule pickups and track status in real-time, while helping authorities optimize routes. Built with Django and React.js, it promotes sustainability through automation.',
    tags: ['Python', 'Django', 'React.js', 'MySQL'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Personal Portfolio Website',
    description: 'A dynamic portfolio built with Python, Django, and React.js to showcase my projects and skills. The site features a clean, responsive design that ensures a great user experience on any device, making it easy to explore my work.',
    tags: ['Python', 'Django', 'React.js'],
    liveLink: 'https://personal-portfolio-website-6wm2.onrender.com',
    githubLink: 'https://github.com/sunnydas56/Personal-Portfolio-Website.git',
  },
  // {
  //   title: 'AI-Powered Plagiarism Checker',
  //   description: 'An advanced tool that leverages natural language processing to detect plagiarism. It intelligently analyzes text for similarities, providing a robust solution for academic and professional integrity. Built with Python and modern AI libraries.',
  //   tags: ['AI', 'Machine Learning', 'Python', 'NLP'],
  //   liveLink: '#',
  //   githubLink: '#',
  // },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Development Journey</h2>
      <div className="timeline">
        {projectsData.map((project, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  <FaGithub /> GitHub
                </a>
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
