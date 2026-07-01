import { useEffect, useState } from "react";
import { FiArrowDown, FiDownload, FiMail } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import profilePic from "../assets/certificates/profilepic.png";

const LINES = [
  { prompt: "whoami", output: "hamail_shaukat" },
  {
    prompt: "cat role.txt",
    output: "IT Student · Aspiring Full Stack Developer",
  },
  {
    prompt: "status --check",
    output: "available_for_internships: true",
  },
];

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState("prompt"); // 'prompt' | 'output' | 'done'

  useEffect(() => {
    if (lineIndex >= LINES.length) {
      setPhase("done");
      return;
    }
    const current = LINES[lineIndex];
    const target = phase === "prompt" ? current.prompt : current.output;

    if (charIndex < target.length) {
      const t = setTimeout(
        () => setCharIndex((c) => c + 1),
        phase === "prompt" ? 38 : 18,
      );
      return () => clearTimeout(t);
    }

    const t = setTimeout(
      () => {
        if (phase === "prompt") {
          setPhase("output");
          setCharIndex(0);
        } else {
          setLineIndex((i) => i + 1);
          setPhase("prompt");
          setCharIndex(0);
        }
      },
      phase === "prompt" ? 220 : 420,
    );
    return () => clearTimeout(t);
  }, [charIndex, phase, lineIndex]);

  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  const scrollToAbout = () =>
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow mono">currently building &amp; learning</p>
          <h1 className="hero__name">
            {profile.name}
            <span className="hero__cursor-dot">.</span>
          </h1>
          <p className="hero__title mono">{profile.title}</p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a className="btn btn-primary" href={profile.resumeFile} download>
              <FiDownload size={15} /> Download Resume
            </a>
            <button className="btn btn-ghost" onClick={scrollToContact}>
              <FiMail size={15} /> Contact Me
            </button>
          </div>

          <button className="hero__scroll-hint mono" onClick={scrollToAbout}>
            <FiArrowDown size={13} /> scroll
          </button>
        </div>

        <div className="hero__visual">
          <div className="hero__photo-frame">
            <div className="hero__photo">
              <img src={profilePic} alt="Hamail Shaukat" />
            </div>
            <span className="hero__photo-tag mono">profile.jpg</span>
          </div>

          <div className="terminal">
            <div className="terminal__bar">
              <span className="terminal__dot terminal__dot--r" />
              <span className="terminal__dot terminal__dot--y" />
              <span className="terminal__dot terminal__dot--g" />
              <span className="terminal__path mono">hamail@portfolio: ~</span>
            </div>
            <div className="terminal__body mono">
              {LINES.slice(0, lineIndex + 1).map((line, i) => {
                const isCurrent = i === lineIndex;
                const promptText =
                  isCurrent && phase === "prompt"
                    ? line.prompt.slice(0, charIndex)
                    : line.prompt;
                const showOutput =
                  !isCurrent || phase === "output" || phase === "done";
                const outputText =
                  isCurrent && phase === "output"
                    ? line.output.slice(0, charIndex)
                    : line.output;

                return (
                  <div className="terminal__line" key={i}>
                    <div>
                      <span className="terminal__prompt-sign">❯</span>{" "}
                      {promptText}
                      {isCurrent && phase === "prompt" && (
                        <span className="terminal__caret" />
                      )}
                    </div>
                    {showOutput && (i < lineIndex || phase !== "prompt") && (
                      <div className="terminal__output">
                        {outputText}
                        {isCurrent && phase === "output" && (
                          <span className="terminal__caret" />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
              {phase === "done" && (
                <div className="terminal__line">
                  <span className="terminal__prompt-sign">❯</span>
                  <span className="terminal__caret terminal__caret--block" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
