import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";
import "./WelcomeIntro.css";

const SESSION_KEY = "radheshyam-portfolio-intro-seen";
const LOADING_MS = 1800;

const LINKS = [
  { label: "GitHub", icon: FaGithub, href: "https://github.com/Radheshamwayal7" },
  { label: "LinkedIn", icon: FaLinkedinIn, href: "https://www.linkedin.com/in/radheshyam-wayal-203ab3416" },
  { label: "Email", icon: FaEnvelope, href: "mailto:shamwayal7@gmail.com" },
];

// Each item on the welcome screen appears one after another.
const list = { show: { transition: { staggerChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

function WelcomeIntro({ onComplete }) {
  const [skip] = useState(hasSeenIntro);
  const [visible, setVisible] = useState(!skip);
  const [loading, setLoading] = useState(true);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!visible) return;
    dialogRef.current?.focus(); // so Esc works while loading
    const timer = setTimeout(() => setLoading(false), LOADING_MS);
    return () => clearTimeout(timer);
  }, [visible]);

  // Returning visitors: let the app show the page straight away.
  useEffect(() => {
    if (skip) onComplete?.();
  }, [skip]);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  const close = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Storage can be blocked; the intro still closes.
    }
    setVisible(false);
  };

  // The background glow follows the visitor's cursor.
  const handlePointerMove = (event) => {
    const box = dialogRef.current;
    box.style.setProperty("--x", `${event.clientX}px`);
    box.style.setProperty("--y", `${event.clientY}px`);
  };

  const handleKeyDown = (event) => {
    const onScreen = event.target === dialogRef.current;
    if (event.key === "Enter" && onScreen && !loading) close();
    if (event.key === "Escape") close();
    if (event.key !== "Tab") return;

    // Keep keyboard focus inside the intro.
    const items = dialogRef.current.querySelectorAll("button, a");
    const first = items[0];
    const last = items[items.length - 1];
    if (!first) {
      event.preventDefault();
      return;
    }
    if (event.shiftKey && (onScreen || document.activeElement === first)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={() => onComplete?.()}>
        {visible && (
          <motion.div
            ref={dialogRef}
            className="welcome-intro"
            role="dialog"
            aria-modal="true"
            aria-label="Welcome"
            tabIndex={-1}
            onKeyDown={handleKeyDown}
            onPointerMove={handlePointerMove}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loader"
                  className="intro-card"
                  role="status"
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <span className="intro-mark" aria-hidden="true">&lt;RW /&gt;</span>
                  <div className="intro-bar" aria-hidden="true">
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: LOADING_MS / 1000, ease: "easeInOut" }}
                    />
                  </div>
                  <p className="intro-loading">Loading portfolio…</p>
                </motion.div>
              ) : (
                <motion.div
                  key="welcome"
                  className="intro-card"
                  variants={list}
                  initial="hidden"
                  animate="show"
                >
                  <motion.p variants={item} className="intro-hello">
                    Welcome to my portfolio
                  </motion.p>
                  <motion.h1 variants={item}>Hi, I’m Radheshyam</motion.h1>
                  <motion.p variants={item} className="intro-text">
                   Java developer | Aspiring FullStack Developer | Software Engineer and BCA student,
                    learning by building real projects.
                  </motion.p>

                  <motion.div variants={item}>
                    <button type="button" className="intro-enter" onClick={close}>
                      View my portfolio
                      <span className="intro-arrow" aria-hidden="true">=&gt;</span>
                    </button>
                  </motion.div>

                  <motion.div variants={item} className="intro-links">
                    {LINKS.map(({ label, icon: Icon, href }) => (
                      <a
                        key={label}
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        aria-label={label}
                        title={label}
                      >
                        <Icon aria-hidden="true" />
                      </a>
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default WelcomeIntro;