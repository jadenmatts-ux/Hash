import React from "react";
import "./Home.css";
import heroImg from "/vite.svg";
const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-container">
        {/* Text Section */}
        <div className="home-content">
          <h1>
            Welcome to <span>HASH</span>
          </h1>
          <p>
            A next-gen tech community driven by innovation, creativity,
            and powerful ideas. Learn. Build. Lead.
          </p>

          <div className="home-buttons">
            <button className="btn primary">Get Started</button>
            <button className="btn secondary">Explore Events</button>
          </div>
        </div>

        {/* Image Section */}
        <div className="home-image">
          <div className="image-glow"></div>
          <img src={heroImg} alt="HASH Illustration" />
        </div>
      </div>
    </section>
  );
};

export default Home;
