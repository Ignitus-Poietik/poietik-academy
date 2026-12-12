import logo from "../assets/b-logo.png";
import "./PublicFooter.css";

const PARENT_SITE_URL =
  import.meta.env.VITE_PARENT_SITE_URL || "https://ignituspoietik.com";
const WHATSAPP_DIRECT_CHAT_URL =
  "https://wa.me/233548136155?text=Hello%20Ignitus%20Poietik%2C%20I%20have%20an%20inquiry%20about%20the%20academy.";

function PublicFooter({ onNavigate }) {
  const handleSectionLink = (event, hash) => {
    event.preventDefault();
    if (window.location.pathname !== "/") {
      if (onNavigate) onNavigate("/" + hash);
      else window.location.href = "/" + hash;
    } else {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.hash = hash;
      }
    }
  };

  const handleRouteLink = (event, path) => {
    event.preventDefault();
    if (onNavigate) onNavigate(path);
    else window.location.href = path;
  };

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-lockup">
              <img src={logo} alt="Poietik Academy" />
              <strong>Poietik Academy</strong>
            </div>
            <p className="footer-tagline">
              Ignite. Create. Solve. Practical technology education by Ignitus
              Poietik in Ghana.
            </p>
            <p className="footer-philosophy">
              Understand a problem. Create a solution. Make an impact.
            </p>
          </div>

          <div className="footer-col">
            <h3>Navigation</h3>
            <ul>
              <li>
                <a
                  href="/#tracks"
                  onClick={(e) => handleSectionLink(e, "#tracks")}
                >
                  Tracks
                </a>
              </li>
              <li>
                <a
                  href="/#curriculum"
                  onClick={(e) => handleSectionLink(e, "#curriculum")}
                >
                  Curriculum
                </a>
              </li>
              <li>
                <a
                  href="/#pedagogy"
                  onClick={(e) => handleSectionLink(e, "#pedagogy")}
                >
                  How we teach
                </a>
              </li>
              <li>
                <a
                  href="/enroll"
                  onClick={(e) => handleRouteLink(e, "/enroll")}
                >
                  Enroll
                </a>
              </li>
              <li>
                <a
                  className="footer-admin-link"
                  href="/admin/login"
                  onClick={(e) => handleRouteLink(e, "/admin/login")}
                >
                  Admin Portal
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Channels</h3>
            <ul>
              <li>
                <a
                  href={WHATSAPP_DIRECT_CHAT_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp: 0548136155
                </a>
              </li>
              <li>
                <a href="mailto:ignituspoietik@gmail.com">
                  ignituspoietik@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@ignituspoietik"
                  target="_blank"
                  rel="noreferrer"
                >
                  TikTok: @ignituspoietik
                </a>
              </li>
              <li>
                <a
                  className="footer-parent-link"
                  href={PARENT_SITE_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ignitus Poietik ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 Ignitus Poietik · A Ghana-based technology company
          </span>
          <span>Accra, Ghana</span>
        </div>
      </div>
    </footer>
  );
}

export default PublicFooter;
