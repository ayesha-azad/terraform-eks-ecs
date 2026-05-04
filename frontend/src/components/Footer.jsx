import React from 'react';
import { FaHeart, FaCloud, FaDocker, FaAws } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Technologies</h3>
          <div className="tech-icons">
            <FaAws title="AWS" />
            <FaDocker title="Docker" />
            <FaCloud title="Kubernetes" />
          </div>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: ayesha@example.com</p>
          <p>Location: Remote / Worldwide</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Made with <FaHeart className="heart-icon" /> by Ayesha Azad | Deployed on EKS | {currentYear}</p>
      </div>
    </footer>
  );
}

export default Footer;