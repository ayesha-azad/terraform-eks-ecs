import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaAws, FaDocker, FaReact } from 'react-icons/fa';

function Projects() {
  const projects = [
    {
      title: "EKS Cluster Deployment",
      description: "Deployed a production-ready EKS cluster with Terraform, including Auto Scaling, Load Balancing, and monitoring.",
      tech: ["AWS EKS", "Terraform", "Kubernetes", "Docker"],
      icons: [<FaAws />, <FaDocker />],
      github: "https://github.com/ayeshaazad/eks-terraform",
      live: "http://my-eks-cluster.com"
    },
    {
      title: "CI/CD Pipeline",
      description: "Implemented end-to-end CI/CD pipeline using Jenkins, Docker, and Kubernetes for automated deployments.",
      tech: ["Jenkins", "Docker", "K8s", "Git"],
      icons: [<FaDocker />],
      github: "https://github.com/ayeshaazad/cicd-pipeline"
    },
    {
      title: "React Portfolio on EKS",
      description: "This portfolio website - containerized React app deployed on AWS EKS with LoadBalancer service.",
      tech: ["React", "Docker", "EKS", "nginx"],
      icons: [<FaReact />, <FaDocker />, <FaAws />],
      github: "https://github.com/ayeshaazad/react-eks-portfolio",
      live: "https://github.com/ayeshaazad"
    },
    {
      title: "Infrastructure as Code",
      description: "AWS infrastructure provisioning using Terraform modules for VPC, ECS, RDS, and S3.",
      tech: ["Terraform", "AWS", "IaC"],
      icons: [<FaAws />],
      github: "https://github.com/ayeshaazad/terraform-aws"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card">
              <div className="project-header">
                <div className="project-icons">
                  {project.icons.map((icon, i) => (
                    <span key={i} className="project-icon">{icon}</span>
                  ))}
                </div>
                <h3>{project.title}</h3>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub /> Code
                </a>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;