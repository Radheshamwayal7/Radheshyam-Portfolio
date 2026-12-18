import {
  GraduationCap,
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
            My background, interests and the experiences
            shaping my journey in software development.
          </p>
        </div>

        <div className="about-profile">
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

          <div className="about-content">
            <span className="about-greeting">
              My journey
            </span>

            <h3>
              Turning curiosity into
              <span> practical projects.</span>
            </h3>

            <p>
              I'm a Bachelor of Computer Applications (BCA)
              student at Samarth College of Computer Science,
              Belhe, affiliated with Savitribai Phule Pune
              University. I'm interested in software development,
              particularly Java-based application development
              and full-stack technologies.
            </p>

            <p>
              I believe practical experience is an important
              part of learning. I've worked on projects ranging
              from a business website and a weather application
              to a collaborative hospital management system.
              These projects have helped me apply programming
              concepts, understand application workflows and
              improve my problem-solving skills.
            </p>

            <div className="about-info-grid">
              <div className="about-info-card">
                <div className="about-info-icon">
                  <GraduationCap size={21} />
                </div>

                <div>
                  <span>EDUCATION</span>

                  <h4>
                    Bachelor of Computer Applications
                  </h4>

                  <p>
                    Samarth College of Computer Science, Belhe
                  </p>

                  <small>
                    Third Year · 2024–2027 · SPPU
                  </small>
                </div>
              </div>
            </div>

            <a href="#projects" className="about-link">
              Explore my projects
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;