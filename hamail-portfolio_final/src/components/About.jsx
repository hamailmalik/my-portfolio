import { FiCheck } from "react-icons/fi";
import Reveal from "./Reveal";
import { about } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal>
          <p className="eyebrow mono">whoami</p>
          <h2 className="section-title">About Me</h2>
        </Reveal>

        <div className="about__grid">
          <div className="about__text">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="about__para">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160} as="aside" className="about__goals">
            <p className="about__goals-title mono">target_role.yaml</p>
            <ul>
              {about.goals.map((goal, i) => (
                <li key={i}>
                  <FiCheck size={15} className="about__goals-icon" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
