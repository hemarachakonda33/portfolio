import React, { useContext } from "react";
import "./home.css";
import { Twitter, Instagram, Linkedin, Github } from "lucide-react";
import Hero from "../../assets/hero.png";
import { ThemeContext } from "../../context/ThemeContext";

const Home = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`home-container ${theme}`}>
      <div className="text-content">
        <span className="hello-greet">
          Hello! <span className="wave">👋</span>
        </span>

        <p className="name-display">
          I'm <span className="highlight">Rachakonda Hema</span>
        </p>

        <p className="role-display">Data Science</p>

        <div className="button-group">
          <a
            href="https://drive.google.com/file/d/1DIpo1HrZzCxtNru-Bh_4x3EhPJ-kOh-P/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-button"
          >
            Download Resume
          </a>

          <a href="#contact" className="get-in-button">
            Get in Touch!
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://x.com/HemaRachak69487"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <Twitter />
          </a>

          <a
            href="https://www.instagram.com/xtreme_chanti/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <Instagram />
          </a>

          <a
            href="https://www.linkedin.com/in/rachakonda-hema/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>

          <a
            href="https://github.com/hemarachakonda33"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github />
          </a>
        </div>
      </div>

      <div className="pic-container">
        <div className="image-bg-shape">
          <img src={Hero} className="hero-image" alt="Hero" />
        </div>
      </div>
    </div>
  );
};

export default Home;
