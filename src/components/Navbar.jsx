
import { Menu, X, Download } from "lucide-react";
import { useState } from "react";

const RESUME_LINK =
  "https://drive.google.com/file/d/1fbSmpQymhQc9jFoKTSFZws82DkoYd89i/view?usp=drive_link";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      {/* LOGO */}
      <a href="#home" className="logo" onClick={closeMenu}>
        Radheshyam<span>.</span>
      </a>

      {/* NAVIGATION */}
      <nav
        id="main-navigation"
        className={menuOpen ? "nav-links active" : "nav-links"}
      >
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>


      </nav>

      {/* DESKTOP RESUME */}
      <a
        href={RESUME_LINK}
        className="resume-btn"
        target="_blank"
        rel="noopener noreferrer"
        onClick={closeMenu}
      >
        <Download size={16} />
        Resume
      </a>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="menu-btn"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}

export default Navbar;
