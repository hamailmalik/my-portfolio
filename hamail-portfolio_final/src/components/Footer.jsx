import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import { profile } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () =>
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__name mono">hamail_shaukat</p>
          <p className="footer__tag">Built with React · Designed &amp; coded from scratch.</p>
        </div>

        <div className="footer__social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <FiMail size={18} />
          </a>
        </div>

        <button className="footer__top" onClick={scrollToTop} aria-label="Back to top">
          <FiArrowUp size={15} />
        </button>
      </div>

      <div className="container footer__bottom mono">
        <span>© {year} Hamail Shaukat. All rights reserved.</span>
      </div>
    </footer>
  );
}
