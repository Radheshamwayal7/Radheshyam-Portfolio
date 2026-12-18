
import {
  SiReact,
  SiMysql,
  SiSpringboot,
} from "react-icons/si";

import { FaCode, FaJava } from "react-icons/fa";
import { ArrowUpRight, Download } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import "../styles/Hero.css";
import "./Hero.css";

const RESUME_LINK =
  "https://drive.google.com/file/d/1RO1oQXFUwGaf5oArwON3VbHdaScG-TaJ/view?usp=sharing";

function Hero({ introComplete = false }) {
  const shouldReduceMotion = useReducedMotion();

  const contentHidden = {
    opacity: 0,
    x: -65,
    y: 15,
    scale: 0.98,
  };

  const visualHidden = {
    opacity: 0,
    x: 65,
    y: 15,
    scale: 0.96,
  };

  const visible = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  const entranceTransition = {
    duration: shouldReduceMotion ? 0 : 0.85,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        initial={contentHidden}
        animate={introComplete ? visible : contentHidden}
        transition={entranceTransition}
      >
        <p className="hero-greeting">
          Hello, I'm <span>Radheshyam</span>
        </p>

        <h1>
          BCA Student &
          <br />
          <span>Aspiring Java Developer</span>
        </h1>

        <p className="hero-description">
          I enjoy building practical web applications and solving
          problems through code. I have a foundation in Java,
          object-oriented programming, JDBC, REST APIs and MySQL.
          I'm currently developing my skills in Spring Boot and
          React through hands-on projects.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
            <ArrowUpRight size={18} />
          </a>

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
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={visualHidden}
        animate={introComplete ? visible : visualHidden}
        transition={{
          ...entranceTransition,
          delay: shouldReduceMotion ? 0 : 0.12,
        }}
      >
        <div className="hero-image-glow"></div>

        <div className="developer-image-wrapper">
          <img
            src={`${import.meta.env.BASE_URL}radhe-profile.jpg`}
            alt="Portrait of Radheshyam Wayal"
            className="developer-character"
          />
        </div>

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
      </motion.div>
    </section>
  );
}

export default Hero;
