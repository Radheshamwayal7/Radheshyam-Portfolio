import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WelcomeIntro from "./components/WelcomeIntro";

const INTRO_SESSION_KEY = "radheshyam-portfolio-intro-seen";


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

          <About />

          <Skills />

          <Projects />

          <Contact />
      </main>

        <Footer />
    </>
  );
}

export default App;