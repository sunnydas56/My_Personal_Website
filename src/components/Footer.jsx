
import React from 'react';
import './Footer.css';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-socials">
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <FaTwitter />
          </a>
        </div>
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} Om Prakash. All rights reserved.
        </p>
        <p className="footer-credits">
          Designed & Built by Om Prakash
        </p>
      </div>
    </footer>
  );
}

export default Footer;
