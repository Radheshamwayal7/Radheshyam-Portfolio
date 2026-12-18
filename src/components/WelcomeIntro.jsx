
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  Terminal,
  Folder,
  Settings2,
  GitBranch,
  Play,
  ArrowRight,
  ChevronRight,
  Command,
  Braces,
  Cpu,
  Layers3,
} from "lucide-react";
import { FaGithub, FaJava } from "react-icons/fa";
import { SiMarkdown, SiApachemaven } from "react-icons/si";
import "./WelcomeIntro.css";

const SESSION_KEY = "radheshyam-portfolio-intro-seen";

const files = {
  "Radheshyam.java": {
    icon: FaJava,
    iconClass: "file-icon-java",
    language: "JAVA",
    lines: [
      <><span className="syntax-purple">public class</span> <span className="syntax-blue">Radheshyam</span> {"{"}</>,
      <>{'    '}<span className="syntax-purple">private final</span> String role = <span className="syntax-yellow">"Java Developer"</span>;</>,
      <>{'    '}<span className="syntax-purple">private final</span> String mindset = <span className="syntax-yellow">"Always Learning"</span>;</>,
      <>{'    '}<span className="syntax-purple">private final</span> String focus = <span className="syntax-yellow">"Building Solutions"</span>;</>,
      <></>,
      <>{'    '}<span className="syntax-purple">public void</span> <span className="syntax-blue">buildFuture</span>() {"{"}</>,
      <>{'        '}<span className="syntax-green">learn</span>();</>,
      <>{'        '}<span className="syntax-green">create</span>();</>,
      <>{'        '}<span className="syntax-green">improve</span>();</>,
      <>{'    }'}</>,
      <>{"}"}</>,
    ],
  },

  "README.md": {
    icon: SiMarkdown,
    iconClass: "file-icon-markdown",
    language: "MARKDOWN",
    lines: [
      <><span className="syntax-blue"># Hello, I'm Radheshyam</span></>,
      <></>,
      <>A developer focused on building useful software.</>,
      <></>,
      <span className="syntax-purple">## Current Focus</span>,
      <>- Java and Object-Oriented Programming</>,
      <>- Spring Boot and REST APIs</>,
      <>- React and frontend development</>,
      <>- Database design with MySQL</>,
      <></>,
      <span className="syntax-purple">## Philosophy</span>,
      <span className="syntax-yellow">Build. Learn. Improve. Repeat.</span>,
    ],
  },

  "pom.xml": {
    icon: SiApachemaven,
    iconClass: "file-icon-maven",
    language: "XML",
    lines: [
      <><span className="syntax-muted">&lt;project&gt;</span></>,
      <>{'  '}&lt;artifactId&gt;portfolio&lt;/artifactId&gt;</>,
      <>{'  '}&lt;developer&gt;Radheshyam&lt;/developer&gt;</>,
      <>{'  '}&lt;language&gt;<span className="syntax-yellow">Java</span>&lt;/language&gt;</>,
      <>{'  '}&lt;framework&gt;Spring Boot&lt;/framework&gt;</>,
      <>{'  '}&lt;frontend&gt;React&lt;/frontend&gt;</>,
      <>{'  '}&lt;build&gt;</>,
      <>{'    '}&lt;status&gt;<span className="syntax-green">In Progress</span>&lt;/status&gt;</>,
      <>{'  '}&lt;/build&gt;</>,
      <><span className="syntax-muted">&lt;/project&gt;</span></>,
    ],
  },
};

const terminalCommands = ["help", "whoami", "open portfolio"];

function WelcomeIntro({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== "true";
    } catch {
      return true;
    }
  });

  const [activeFile, setActiveFile] = useState("Radheshyam.java");
  const [command, setCommand] = useState("open portfolio");
  const [output, setOutput] = useState([
    { text: "Portfolio workspace initialized.", type: "muted" },
    { text: 'Type "help" to view available commands.', type: "muted" },
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  // Prevent background scrolling while the intro is open.
  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  const closeIntro = () => {
    if (isExiting) return;

    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Continue if session storage is unavailable.
    }

    setIsExiting(true);

    // Finish the intro fade before revealing the Hero.
    window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 350);
  };

  const runCommand = (event) => {
    event?.preventDefault();

    if (isRunning || isExiting) return;

    const value = command.trim().toLowerCase();

    if (!value) {
      setOutput((previous) => [
        ...previous,
        { text: "Enter a command to continue.", type: "error" },
      ]);
      return;
    }

    if (value === "clear") {
      setOutput([]);
      setCommand("");
      return;
    }

    if (value === "help") {
      setOutput((previous) => [
        ...previous,
        { text: "$ help", type: "command" },
        { text: "Available commands:", type: "normal" },
        { text: "  whoami            About the developer", type: "normal" },
        { text: "  open portfolio    Enter the portfolio", type: "normal" },
        { text: "  clear             Clear terminal output", type: "normal" },
      ]);
      setCommand("");
      return;
    }

    if (value === "whoami") {
      setOutput((previous) => [
        ...previous,
        { text: "$ whoami", type: "command" },
        { text: "Radheshyam — Student & Java Developer.", type: "success" },
        {
          text: "Interested in software development and building practical applications.",
          type: "normal",
        },
      ]);
      setCommand("");
      return;
    }

    if (value === "open portfolio") {
      setIsRunning(true);

      setOutput((previous) => [
        ...previous,
        { text: "$ open portfolio", type: "command" },
        { text: "Access granted. Loading portfolio...", type: "success" },
      ]);

      window.setTimeout(closeIntro, 700);
      return;
    }

    setOutput((previous) => [
      ...previous,
      { text: `$ ${command}`, type: "command" },
      {
        text: `Command not found: ${command}. Type "help" for assistance.`,
        type: "error",
      },
    ]);

    setCommand("");
  };

  const selectedFile = files[activeFile];
  const FileIcon = selectedFile.icon;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="welcome-intro"
          initial={{ opacity: 1 }}
          animate={{
            opacity: isExiting ? 0 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: {
              duration: 0.35,
              ease: "easeOut",
            },
          }}
        >
          <div className="intro-grid-background" />
          <div className="intro-orb intro-orb-one" />
          <div className="intro-orb intro-orb-two" />

          <motion.div
            className="workspace"
            initial={{ opacity: 0, y: 18 }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <header className="workspace-header">
              <div className="workspace-brand">
                <div className="brand-symbol">
                  <Code2 size={19} />
                </div>
                <span>
                  radheshyam<span className="orange">.dev</span>
                </span>
              </div>

              <div className="workspace-header-center">
                <span className="header-branch">
                  <GitBranch size={13} /> main
                </span>
                <span className="header-divider">/</span>
                <span>developer-portfolio</span>
              </div>

              <a
                className="github-link"
                href="https://github.com/Radheshamwayal7"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <FaGithub size={18} />
                <span>GitHub</span>
              </a>
            </header>

            <main className="workspace-main">
              <section className="intro-copy">
                <div className="intro-overline">
                  <span className="overline-line" />
                  DEVELOPER PORTFOLIO · 2026
                </div>

                <h1>
                  Hello, World<span className="orange">.</span>
                </h1>

                <p className="intro-description">
                  I'm <strong>Radheshyam.</strong> I turn ideas into
                  functional software, one line of code at a time.
                </p>

                <div className="intro-tags">
                  <span><Code2 size={13} /> Java Developer</span>
                  <span><Layers3 size={13} /> Full-Stack Learner</span>
                  <span><Cpu size={13} /> Problem Solver</span>
                </div>
              </section>

              <section className="editor-panel">
                <div className="editor-titlebar">
                  <div className="window-controls">
                    <span className="window-control red-control" />
                    <span className="window-control yellow-control" />
                    <span className="window-control neutral-control" />
                  </div>

                  <div className="editor-window-title">
                    <Code2 size={13} />
                    <span>radheshyam-portfolio</span>
                  </div>

                  <div className="editor-title-end">WORKSPACE</div>
                </div>

                <div className="editor-layout">
                  <aside className="editor-activitybar">
                    <div className="activity-icon active">
                      <FilesIcon />
                    </div>
                    <div className="activity-icon">
                      <FaGithub size={19} />
                    </div>
                    <div className="activity-icon">
                      <GitBranch size={19} />
                    </div>
                    <div className="activity-icon">
                      <Settings2 size={19} />
                    </div>
                  </aside>

                  <aside className="editor-explorer">
                    <div className="explorer-heading">EXPLORER</div>

                    <div className="explorer-project">
                      <ChevronRight size={13} className="explorer-chevron" />
                      <Folder size={14} />
                      <span>PORTFOLIO</span>
                    </div>

                    {Object.keys(files).map((fileName) => {
                      const Icon = files[fileName].icon;

                      return (
                        <button
                          key={fileName}
                          type="button"
                          className={`explorer-file ${
                            activeFile === fileName ? "selected" : ""
                          }`}
                          onClick={() => setActiveFile(fileName)}
                          disabled={isExiting}
                        >
                          <Icon
                            size={13}
                            className={`file-type-icon ${files[fileName].iconClass}`}
                          />
                          <span>{fileName}</span>
                        </button>
                      );
                    })}
                  </aside>

                  <div className="editor-code-panel">
                    <div className="editor-tabs">
                      {Object.keys(files).map((fileName) => {
                        const Icon = files[fileName].icon;

                        return (
                          <button
                            key={fileName}
                            type="button"
                            className={`editor-tab ${
                              activeFile === fileName ? "selected" : ""
                            }`}
                            onClick={() => setActiveFile(fileName)}
                            disabled={isExiting}
                          >
                            <Icon
                              size={12}
                              className={`file-type-icon ${files[fileName].iconClass}`}
                            />
                            {fileName}
                          </button>
                        );
                      })}
                    </div>

                    <div className="editor-breadcrumb">
                      <Folder size={12} />
                      portfolio
                      <ChevronRight size={12} />
                      <FileIcon
                        size={12}
                        className={`file-type-icon ${selectedFile.iconClass}`}
                      />
                      {activeFile}
                    </div>

                    <div className="code-area">
                      {selectedFile.lines.map((line, index) => (
                        <motion.div
                          className="code-line"
                          key={`${activeFile}-${index}`}
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.16,
                            delay: index * 0.025,
                          }}
                        >
                          <span className="line-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="code-text">{line}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="editor-statusbar">
                      <span><GitBranch size={12} /> main</span>
                      <span>{selectedFile.language}</span>
                      <span>UTF-8</span>
                      <span>Spaces: 4</span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="terminal-panel">
                <div className="terminal-topbar">
                  <div className="terminal-title">
                    <Terminal size={15} />
                    <span>INTEGRATED TERMINAL</span>
                  </div>
                  <span className="terminal-shell">POWERSHELL / BASH</span>
                </div>

                <div className="terminal-output" aria-live="polite">
                  {output.map((item, index) => (
                    <div
                      className={`terminal-line terminal-${item.type}`}
                      key={index}
                    >
                      {item.text}
                    </div>
                  ))}
                </div>

                <form className="terminal-form" onSubmit={runCommand}>
                  <span className="terminal-prompt">➜</span>
                  <span className="terminal-directory">portfolio</span>
                  <span className="terminal-dollar">$</span>

                  <input
                    type="text"
                    value={command}
                    onChange={(event) => setCommand(event.target.value)}
                    placeholder="Type a command..."
                    aria-label="Terminal command"
                    autoComplete="off"
                    spellCheck="false"
                    disabled={isRunning || isExiting}
                  />

                  <button
                    type="submit"
                    disabled={isRunning || isExiting}
                    aria-label="Run command"
                  >
                    <Play size={14} />
                    <span>{isRunning ? "Opening..." : "Run"}</span>
                    <ArrowRight size={14} />
                  </button>
                </form>

                <div className="terminal-shortcuts">
                  <span>TRY:</span>
                  {terminalCommands.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setCommand(item)}
                      disabled={isRunning || isExiting}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </section>

              <footer className="workspace-footer">
                <div className="footer-left">
                  <Command size={13} />
                  <span>Interactive developer experience</span>
                </div>
                <span className="footer-right">BUILD YOUR NEXT CHAPTER.</span>
              </footer>
            </main>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FilesIcon() {
  return <Braces size={19} />;
}

export default WelcomeIntro;
