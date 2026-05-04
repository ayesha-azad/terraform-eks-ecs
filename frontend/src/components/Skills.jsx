import React from 'react';
import { 
  FaAws, FaDocker, FaPython, FaJs, FaReact, FaGitAlt, 
  FaLinux, FaDatabase, FaCloudscale, FaCodeBranch 
} from 'react-icons/fa';
import { SiTerraform, SiKubernetes, SiJenkins, SiPrometheus } from 'react-icons/si';

function Skills() {
  const skillCategories = [
    {
      title: "Cloud & Infrastructure",
      skills: [
        { name: "AWS", icon: <FaAws />, level: "90%" },
        { name: "Terraform", icon: <SiTerraform />, level: "85%" },
        { name: "Kubernetes", icon: <SiKubernetes />, level: "80%" },
        { name: "Docker", icon: <FaDocker />, level: "90%" }
      ]
    },
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", icon: <FaPython />, level: "85%" },
        { name: "JavaScript", icon: <FaJs />, level: "80%" },
        { name: "React", icon: <FaReact />, level: "75%" }
      ]
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "CI/CD", icon: <SiJenkins />, level: "85%" },
        { name: "Git", icon: <FaGitAlt />, level: "90%" },
        { name: "Monitoring", icon: <SiPrometheus />, level: "75%" },
        { name: "Linux", icon: <FaLinux />, level: "85%" }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3>{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-level" style={{ width: skill.level }}>
                        <span className="skill-percent">{skill.level}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;