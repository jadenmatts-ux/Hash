import React from "react";
import "./Events.css";

const Events = () => {
  return (
    <section className="events" id="events">
      <div className="events-container">
        {/* Header */}
        <div className="events-header">
          <h2>
            Upcoming <span>Events</span>
          </h2>
          <p>
            Explore workshops, hackathons, and tech talks hosted by HASH.
          </p>
        </div>

        {/* Event Cards */}
        <div className="events-grid">
          <div className="event-card">
            <div className="event-date">
              <span>12</span>
              <small>OCT</small>
            </div>
            <h3>Hackathon 2025</h3>
            <p>
              A 24-hour coding marathon focused on building innovative
              solutions with real-world impact.
            </p>
            <button className="event-btn">Register</button>
          </div>

          <div className="event-card featured">
            <div className="event-date">
              <span>25</span>
              <small>NOV</small>
            </div>
            <h3>AI & ML Workshop</h3>
            <p>
              Hands-on workshop covering AI fundamentals, ML models,
              and real-time projects.
            </p>
            <button className="event-btn">Join Now</button>
          </div>

          <div className="event-card">
            <div className="event-date">
              <span>10</span>
              <small>DEC</small>
            </div>
            <h3>Tech Talk Series</h3>
            <p>
              Industry experts share insights on modern technologies,
              startups, and innovation.
            </p>
            <button className="event-btn">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
