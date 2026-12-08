
import {
  SiReact,
  SiMysql,
  SiSpringboot,
} from "react-icons/si";

import { FaCode, FaJava } from "react-icons/fa";
import { ArrowUpRight, Download } from "lucide-react";

import "../styles/Hero.css";
import "./Hero.css";

const RESUME_LINK =
  "https://drive.google.com/file/d/1fbSmpQymhQc9jFoKTSFZws82DkoYd89i/view?usp=drive_link";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* LEFT CONTENT */}
      <div className="hero-content">

        <p className="hero-greeting">
          Hello, I'm <span>Radheshyam</span>
        </p>

        <h1>
          Java Full Stack
          <br />
          <span>Developer</span>
        </h1>

        <p className="hero-description">
          I'm a student who enjoys building
          practical web applications. I have a foundation in
          Java, OOP, JDBC, REST APIs and MySQL. I'm currently
          learning Spring Boot and React.js while strengthening
          my development skills through hands-on projects.
        </p>

        {/* ACTION BUTTONS */}
        <div className="hero-buttons">

          {/* DESKTOP AND MOBILE */}
          <a href="#projects" className="primary-btn">
            View My Work
            <ArrowUpRight size={18} />
          </a>

          {/* DESKTOP ONLY */}
          <a href="#contact" className="secondary-btn">
            Contact Me
            <ArrowUpRight size={18} />
          </a>

          {/* MOBILE ONLY */}
          <a
            href={RESUME_LINK}
            className="mobile-hero-resume"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download size={16} />
            Resume
          </a>

        </div>
      </div>

      {/* RIGHT VISUAL */}
      <div className="hero-visual">

        <div className="hero-image-glow"></div>

        {/* PROFILE IMAGE */}
        <div className="developer-image-wrapper">
          <img
            src={`${import.meta.env.BASE_URL}radhe-profile.jpg`}
            alt="Portrait of Radheshyam Wayal"
            className="developer-character"
          />
        </div>

        {/* TECHNOLOGY CARDS */}
        <div className="tech-card java-card">
          <FaJava />
          <small>Java</small>
        </div>

        <div className="tech-card react-card">
          <SiReact />
          <small>React</small>
        </div>

        <div className="tech-card code-card-new">
          <FaCode />
        </div>

        <div className="tech-card mysql-card">
          <SiMysql />
          <small>MySQL</small>
        </div>

        <div className="tech-card spring-card">
          <SiSpringboot />
          <small>Spring Boot</small>
        </div>

      </div>
    </section>
  );
}

export default Hero;
