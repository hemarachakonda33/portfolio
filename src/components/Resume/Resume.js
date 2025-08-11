import React, { useContext } from "react";
import "./Resume.css";
import { ThemeContext } from "../../context/ThemeContext";

const Resume = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <section
      id="resume"
      className={`resume ${theme === "dark" ? "dark-theme" : ""}`}
    >
      <div>
        {/* Section Title */}
        <div className="section-title">
          <h2>Resume</h2>
        </div>

        {/* Two-Column Layout */}
        <div className="row">
          {/* Education Column */}
          <div className="column">
            <h3 className="resume-title">Education</h3>

            <div className="resume-item">
              <h4>Bachelor Of Computer Science And Engineering</h4>
              <h5>Sep 2021 - March 2025</h5>
              <p>
                <em>Sree Vahini Institute Of Science And Technology - Tiruvuru</em>
              </p>
              <p>
                Relevant coursework in Data Structures, Algorithms, Operating Systems, Computer Networks, Database Management Systems, Software Engineering, and Web Development.
              </p>
            </div>

            <div className="resume-item">
              <h4>Intermediate</h4>
              <h5>June 2019 - March 2021</h5>
              <p>
                <em>DKNP Junior College - Vissannapeta</em>
              </p>
              <p>
                Relevant coursework in Mathematics, Physics, Chemistry, Basic Computer Programming, and Problem-Solving Techniques.
              </p>
            </div>

            <div className="resume-item">
              <h4>Secondary School Education</h4>
              <h5>June 2018 - March 2019</h5>
              <p>
                <em>VIKAS HIGH SCHOOL CHATRAI</em>
              </p>
              <p>
                Relevant coursework in Mathematics, Physical Science, Biological Science, Social Studies, and Information Technology Fundamentals.
              </p>
            </div>
          </div>

          {/* Professional Experience Column */}
          <div className="column">
            <h3 className="resume-title">Professional Experience</h3>

            <div className="resume-item">
              <h4>Final Project</h4>
              <h5>2025 - 2025</h5>
              <p>
                <em>Sree Vahini Institute of Science & Technology Tiruvuru - 521 235. NTR Dist. Andhra Pradesh. India.</em>
              </p>
              <ul>
                <li>
                  Effectively addressed student inquiries and concerns regarding
                  course content, assignments, and technical issues.
                </li>
                <li>
                  Offered clear and concise explanations to students, helping
                  them understand complex concepts.
                </li>
                <li>
                  Stayed updated on course materials, instructional methods, and
                  technological tools to assist students.
                </li>
                
              </ul>
            </div>

            <div className="resume-item">
              <h4>Intership</h4>
              <h5>2022 - 2023</h5>
              <p>
                <em>AI & ML Developer (Machine Learning) - Chip Electronics</em>
              </p>
              <ul>
                <li>
                  Developed and deployed machine learning models to optimize product performance and enhance predictive capabilities for embedded systems and electronics applications.
                </li>
                <li>
                  Worked on end-to-end ML pipelines, from data collection and preprocessing to model training, evaluation, and deployment.
                </li>
                <li>
                  Collaborated with cross-functional teams to integrate AI-driven solutions into hardware products, improving efficiency, accuracy, and automation.
                </li>
                <li>
                  Leveraged Python, TensorFlow, and scikit-learn for algorithm development and applied data visualization techniques for actionable insights.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Download Resume Button */}
        <div className="download-btn">
          <a
            href="https://drive.google.com/file/d/1DIpo1HrZzCxtNru-Bh_4x3EhPJ-kOh-P/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
