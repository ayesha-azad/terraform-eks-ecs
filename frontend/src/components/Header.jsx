import React from 'react';
import { FaCode, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <FaCode className="logo-icon" />
          <h2>Ayesha Azad</h2>
        </div>
        <nav className="nav-menu">
          <a href="#home">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="social-links">
          <a href="https://github.com/ayeshaazad" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/ayeshaazad" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="mailto:ayesha@example.com">
            <FaEnvelope />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;