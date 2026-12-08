
import {
  GraduationCap,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-header">
          <span className="section-tag">ABOUT ME</span>

          <h2>
            A little about <span>who I am.</span>
          </h2>

          <p>
            Not just the technologies I use, but the journey,
            learning and experiences behind the work I build.
          </p>
        </div>

        <div className="about-profile">

          {/* PROFILE PHOTO */}
          <div className="about-photo-card">
            <img
              src={`${import.meta.env.BASE_URL}radhe-profile1.jpg`}
              alt="Radheshyam Wayal"
              className="about-photo"
              loading="lazy"
            />

            <div className="about-photo-caption">
              <span className="about-photo-name">
                Radheshyam Wayal
              </span>
              <span className="about-photo-role">
                BCA Student · Aspiring Java Developer
              </span>
            </div>
          </div>

          {/* PERSONAL INTRODUCTION */}
          <div className="about-content">

            <span className="about-greeting">
              A bit about my journey
            </span>

            <h3>
              Learning, building and growing
              <span> one project at a time.</span>
            </h3>

            <p>
              I'm a final-year BCA student at Samarth College
              of Computer Science, Belhe, affiliated with
              Savitribai Phule Pune University. I enjoy learning
              how software works and turning what I learn into
              practical applications.
            </p>

            <p>
              I learn best by building. My projects have ranged
              from a business website and a weather application
              to a team-based hospital management system.
              Each experience has helped me understand the
              development process, work through challenges
              and become more confident with practical coding.
            </p>

            <p>
              Alongside college, I'm pursuing a Java Full Stack
              Development program at Cyber Success. My focus
              is on strengthening my fundamentals, improving
              through hands-on work and preparing for the next
              step in my software development career.
            </p>

            {/* EDUCATION AND TRAINING */}
            <div className="about-info-grid">

              <div className="about-info-card">
                <div className="about-info-icon">
                  <GraduationCap size={21} />
                </div>

                <div>
                  <span>EDUCATION</span>
                  <h4>Bachelor of Computer Applications</h4>
                  <p>
                    Samarth College of Computer Science, Belhe
                  </p>
                  <small>
                    Third Year · 2024–2027 · SPPU
                  </small>
                </div>
              </div>

              <div className="about-info-card">
                <div className="about-info-icon">
                  <BookOpen size={21} />
                </div>

                <div>
                  <span>TRAINING</span>
                  <h4>Java Full Stack Development</h4>
                  <p>Cyber Success</p>
                  <small>
                    6+ month industry-oriented program
                  </small>
                </div>
              </div>

            </div>

            <a href="#projects" className="about-link">
              Take a look at my work
              <ArrowUpRight size={17} />
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
