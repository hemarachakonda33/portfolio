import React, { useContext } from "react";
import "./about.css";
import { Globe, Server, Code2 } from "lucide-react";
import { ThemeContext } from "../../context/ThemeContext";

const About = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`about-wrapper ${theme === "dark" ? "dark-theme" : ""}`}>
      <div className="about-container">
        <h3 
          className="about-main-title"
          style={{ marginBottom: 24, marginTop: 8 }}
        >
          About Me
        </h3>
        <p 
          className="about-description"
          style={{ marginTop: 28, lineHeight: 1.7 }}
        >
          As a motivated and eager-to-learn individual, I am excited to begin my career with a strong interest in
          Data Science, Artificial Intelligence, and Machine Learning using Python. I am passionate about solving
          real-world problems and delivering high-quality solutions that create meaningful impact. I thrive in
          collaborative environments, embrace new challenges that foster continuous learning, and am committed
          to adapting quickly to emerging technologies. With this drive, I look forward to contributing effectively
          to innovative projects across AI and data domains.
        </p>

        
      </div>
    </div>
  );
};

export default About;
