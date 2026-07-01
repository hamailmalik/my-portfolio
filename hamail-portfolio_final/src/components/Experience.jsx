import { FiBriefcase } from "react-icons/fi";
import Reveal from "./Reveal";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal>
          <p className="eyebrow mono">log --work</p>
          <h2 className="section-title">Internship &amp; Experience</h2>
          <p className="section-desc">
            Where the theory gets tested — internships and hands-on roles that shaped how I work.
          </p>
        </Reveal>

        <div className="timeline">
          {experience.map((exp, i) => (
            <Reveal key={exp.id} delay={i * 90} className="timeline__entry">
              <div className="timeline__rail">
                <span className="timeline__node">
                  <FiBriefcase size={14} />
                </span>
                {i < experience.length - 1 && <span className="timeline__connector" />}
              </div>

              <div className="timeline__card card">
                <div className="timeline__head">
                  <span className="timeline__type mono">{exp.type}</span>
                  <span className="timeline__period mono">{exp.period}</span>
                </div>
                <h3 className="timeline__role">{exp.role}</h3>
                <p className="timeline__org">{exp.org}</p>

                <ul className="timeline__points">
                  {exp.points.map((p, pi) => (
                    <li key={pi}>{p}</li>
                  ))}
                </ul>

                <div className="timeline__skills">
                  {exp.skillsLearned.map((s) => (
                    <span className="tech-tag mono" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
