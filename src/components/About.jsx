import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Heading */}
        <div className="about-header">
          <h2>
            About <span>HASH</span>
          </h2>
          <p>
            Who we are, what we do, and why we exist.
          </p>
        </div>

        {/* Cards */}
        <div className="about-cards">
          <div className="about-card">
            <h3>🚀 Our Mission</h3>
            <p>
              To empower students and developers through hands-on learning,
              collaboration, and real-world tech experiences.
            </p>
          </div>

          <div className="about-card highlight">
            <h3>💡 What is HASH?</h3>
            <p>
              HASH is a tech-driven community focused on innovation, coding,
              design, and building impactful digital solutions together.
            </p>
          </div>

          <div className="about-card">
            <h3>🌐 Our Vision</h3>
            <p>
              Creating a future-ready generation of creators, leaders, and
              problem solvers powered by technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
