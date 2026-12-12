import { useState } from "react";
import { MdArrowForward, MdClose, MdMenu } from "react-icons/md";
import logo from "../assets/b-logo.png";
import "./PublicHeader.css";

const PARENT_SITE_URL =
  import.meta.env.VITE_PARENT_SITE_URL || "https://ignituspoietik.com";

function PublicHeader({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (event, hash) => {
    event.preventDefault();
    closeMenu();
    if (window.location.pathname !== "/") {
      onNavigate("/" + hash);
    } else {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.hash = hash;
      }
    }
  };

  return (
    <header className={`public-header ${menuOpen ? "menu-open" : ""}`}>
      <div className="shell public-header-inner">
        <a
          className="public-brand"
          href="/"
          onClick={(event) => {
            event.preventDefault();
            closeMenu();
            onNavigate("/");
          }}
        >
          <img src={logo} alt="Poietik Academy" />
          <span className="public-brand-name">Poietik Academy</span>
        </a>

        <nav className="public-nav" aria-label="Primary navigation">
          <a href="/#tracks" onClick={(e) => handleNavClick(e, "#tracks")}>
            Tracks
          </a>
          <a
            href="/#curriculum"
            onClick={(e) => handleNavClick(e, "#curriculum")}
          >
            Curriculum
          </a>
          <a href="/#pedagogy" onClick={(e) => handleNavClick(e, "#pedagogy")}>
            How we teach
          </a>
          <a href="/#cohorts" onClick={(e) => handleNavClick(e, "#cohorts")}>
            Cohorts
          </a>
          <a
            className="nav-parent-link"
            href={PARENT_SITE_URL}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Ignitus Poietik
          </a>
          <button
            className="btn-primary mobile-drawer-cta"
            type="button"
            onClick={() => {
              closeMenu();
              onNavigate("/enroll");
            }}
          >
            Enroll now <MdArrowForward />
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="btn-primary header-cta"
            type="button"
            onClick={() => {
              closeMenu();
              onNavigate("/enroll");
            }}
          >
            Enroll now <MdArrowForward />
          </button>
          <button
            className="mobile-menu"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <MdClose /> : <MdMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default PublicHeader;
