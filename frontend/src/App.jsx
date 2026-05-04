import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <section id="home" className="hero-section">
          <div className="hero-container">
            <h1 className="hero-title">Hi, I'm <span className="highlight">Ayesha Azad</span></h1>
            <h2 className="hero-subtitle">DevOps Engineer & Cloud Architect</h2>
            <p className="hero-description">
              Specializing in AWS, Kubernetes, Terraform, and CI/CD pipelines.
              Passionate about building scalable, resilient cloud infrastructure.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View Projects</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <h3>3+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h3>20+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h3>5+</h3>
                <p>AWS Certifications</p>
              </div>
            </div>
          </div>
        </section>
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;