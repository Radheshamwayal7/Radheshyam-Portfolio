
import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WelcomeIntro from "./components/WelcomeIntro";

const INTRO_SESSION_KEY = "radheshyam-portfolio-intro-seen";

const revealSettings = {
  initial: {
    opacity: 0,
    y: 35,
  },
  whileInView: {
    opacity: 1,
    y: 0,
  },
  viewport: {
    once: true,
    amount: 0.15,
  },
  transition: {
    duration: 0.75,
    ease: [0.22, 1, 0.36, 1],
  },
};

function App() {
  const [introComplete, setIntroComplete] = useState(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) === "true";
    } catch {
      return false;
    }
  });

  return (
    <>
      <WelcomeIntro onComplete={() => setIntroComplete(true)} />

      <Navbar />

      <main>
        <Hero introComplete={introComplete} />

        <motion.div {...revealSettings}>
          <About />
        </motion.div>

        <motion.div {...revealSettings}>
          <Skills />
        </motion.div>

        <motion.div {...revealSettings}>
          <Projects />
        </motion.div>

        <motion.div {...revealSettings}>
          <Contact />
        </motion.div>
      </main>

      <motion.div {...revealSettings}>
        <Footer />
      </motion.div>
    </>
  );
}

export default App;
