import { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

const NAV_ITEMS = [
  { id: "hero", label: "home", code: "~" },
  { id: "about", label: "about", code: "whoami" },
  { id: "skills", label: "skills", code: "skills --list" },
  { id: "projects", label: "projects", code: "ls ./projects" },
  { id: "experience", label: "experience", code: "log --work" },
  { id: "certifications", label: "certs", code: "certs --verify" },
  { id: "education", label: "education", code: "cat degree.txt" },
  { id: "contact", label: "contact", code: "ping me" },
];

export default function StatusRail() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Mobile top bar */}
      <div className="mobile-bar">
        <span className="mobile-bar__brand mono">HS_</span>
        <div className="mobile-bar__actions">
          <button
            className="rail-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>
          <button
            className="mobile-bar__hamburger"
            aria-label="Open navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <nav className={`mobile-drawer ${open ? "is-open" : ""}`}>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                className={active === item.id ? "is-active" : ""}
                onClick={() => handleNavClick(item.id)}
              >
                <span className="mono">{item.code}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop rail */}
      <aside className="status-rail" aria-label="Section navigation">
        <div className="status-rail__brand mono" title="Hamail Shaukat">
          HS
        </div>

        <nav className="status-rail__nav">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="status-rail__item">
                <button
                  className={active === item.id ? "is-active" : ""}
                  onClick={() => handleNavClick(item.id)}
                  aria-label={item.label}
                >
                  <span className="status-rail__dot" />
                  <span className="status-rail__tooltip mono">{item.code}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="status-rail__theme"
          onClick={toggleTheme}
          aria-label="Toggle light and dark theme"
          title="Toggle theme"
        >
          {theme === "dark" ? <FiSun size={17} /> : <FiMoon size={17} />}
        </button>
      </aside>
    </>
  );
}
