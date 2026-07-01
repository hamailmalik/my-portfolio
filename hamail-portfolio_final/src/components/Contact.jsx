import { useState } from "react";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiCheckCircle } from "react-icons/fi";
import Reveal from "./Reveal";
import { profile } from "../data/portfolioData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sent

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Front-end only placeholder — wire this up to an email service
    // (e.g. Formspree, EmailJS) or your own API endpoint.
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <p className="eyebrow mono">ping me</p>
          <h2 className="section-title">Let's Talk</h2>
          <p className="section-desc">
            Open to internships, entry-level roles, and interesting collaborations. Reach out —
            I'll get back to you.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__info">
            <a className="contact__info-row" href={`mailto:${profile.email}`}>
              <span className="contact__info-icon">
                <FiMail size={17} />
              </span>
              <div>
                <p className="contact__info-label mono">email</p>
                <p className="contact__info-value">{profile.email}</p>
              </div>
            </a>

            <a className="contact__info-row" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              <span className="contact__info-icon">
                <FiPhone size={17} />
              </span>
              <div>
                <p className="contact__info-label mono">phone</p>
                <p className="contact__info-value">{profile.phone}</p>
              </div>
            </a>

            <a
              className="contact__info-row"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__info-icon">
                <FiLinkedin size={17} />
              </span>
              <div>
                <p className="contact__info-label mono">linkedin</p>
                <p className="contact__info-value">/in/hamail-shaukat</p>
              </div>
            </a>

            <a
              className="contact__info-row"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__info-icon">
                <FiGithub size={17} />
              </span>
              <div>
                <p className="contact__info-label mono">github</p>
                <p className="contact__info-value">github.com/hamailmalik</p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={100} className="contact__form-wrap card">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                />
              </div>

              <button type="submit" className="btn btn-primary contact__submit">
                {status === "sent" ? (
                  <>
                    <FiCheckCircle size={15} /> Message Queued
                  </>
                ) : (
                  <>
                    <FiSend size={15} /> Send Message
                  </>
                )}
              </button>
              {status === "sent" && (
                <p className="contact__success mono">
                  Saved locally — connect a form service to send this for real.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
