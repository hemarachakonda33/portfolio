import React, { useContext } from "react";
import "./Skills.css";
import { ThemeContext } from "../../context/ThemeContext";

export default function Skills() {
  const { theme } = useContext(ThemeContext);
  const skills = [
    {
      category: "Data Science",
      items: [
        { name: "Data Analysis", level: 90 },
        { name: "Data Cleaning", level: 85 },
        { name: "Data Visualization", level: 80 },
      ],
    },
    {
      category: "Machine Learning",
      items: [
        { name: "Model Building", level: 80 },
        { name: "Supervised Learning", level: 75 },
        { name: "Unsupervised Learning", level: 70 },
      ],
    },
    {
      category: "Artificial Intelligence",
      items: [
        { name: "AI Concepts", level: 75 },
        { name: "Problem Solving with AI Techniques", level: 70 },
      ],
    },
    {
      category: "Tools & Libraries",
      items: [
        { name: "Pandas", level: 90 },
        { name: "NumPy", level: 85 },
        { name: "Matplotlib", level: 80 },
        { name: "Scikit-learn", level: 80 },
      ],
    },
    {
      category: "Programming Fundamentals",
      items: [
        { name: "Python", level: 95 },
        { name: "SQL", level: 80 },
      ],
    },
    {
      category: "Soft Skills",
      items: [
        { name: "Critical Thinking", level: 85 },
        { name: "Problem-Solving", level: 90 },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className={`skills-section ${theme === "dark" ? "dark-theme" : ""}`}
    >
      <div className="skills-container">
        <h2 
          className="skills-heading"
          style={{ color: '#fff', fontSize: '2.8rem', fontWeight: 700, letterSpacing: 1, textAlign: 'center', marginBottom: 32 }}
        >
          Skills
        </h2>

        <div className="skills-grid">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category} className="skill-card">
              <h3 className="skill-category">{skillGroup.category}</h3>
              <div className="skill-list">
                {skillGroup.items.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-label">{skill.name}</div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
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
