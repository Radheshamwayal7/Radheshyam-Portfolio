import { ArrowUpRight, Download } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";


const RESUME_LINK =
  "https://drive.google.com/file/d/1RO1oQXFUwGaf5oArwON3VbHdaScG-TaJ/view?usp=sharing";

function Hero({ introComplete = false }) {
  const shouldReduceMotion = useReducedMotion();

  const hiddenLeft = {
    opacity: 0,
    x: -30,
  };

  const hiddenRight = {
    opacity: 0,
    x: 30,
  };

  const visible = {
    opacity: 1,
    x: 0,
  };

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.7,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        initial={hiddenLeft}
        animate={introComplete ? visible : hiddenLeft}
        transition={transition}
      >
        

        <p className="hero-greeting">Hello, I'm</p>

        <h1 className="hero-title">
          Radheshyam
          <span>Wayal.</span>
        </h1>

        <div className="hero-profession">
          <span className="hero-profession-line" />
          Java Developer | Aspiring Full Stack Developer
        </div>

        <p className="hero-description">
          I enjoy solving problems, exploring how software works,
          and turning ideas into applications that are practical
          and useful. I'm always looking for opportunities to
          learn, build, and improve.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Projects
            <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-btn">
            Get In Touch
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
        initial={hiddenRight}
        animate={introComplete ? visible : hiddenRight}
        transition={{
          ...transition,
          delay: shouldReduceMotion ? 0 : 0.12,
        }}
      >
        <div className="hero-photo-frame">
          <div className="hero-photo-accent" />

          <img
            src={`${import.meta.env.BASE_URL}radhe-profile.jpg`}
            alt="Radheshyam Wayal"
            className="developer-character"
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;