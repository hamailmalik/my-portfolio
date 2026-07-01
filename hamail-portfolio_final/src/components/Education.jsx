import { FiBookOpen, FiAward } from "react-icons/fi";
import Reveal from "./Reveal";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <Reveal>
          <p className="eyebrow mono">cat degree.txt</p>
          <h2 className="section-title">Education</h2>
        </Reveal>

        <div className="education__grid">
          <Reveal className="education__main card">
            <div className="education__icon">
              <FiBookOpen size={22} />
            </div>
            <h3 className="education__degree">{education.degree}</h3>
            <p className="education__university">{education.university}</p>
            <div className="education__meta">
              <span className="mono">{education.period}</span>
              <span className="education__cgpa mono">CGPA: {education.cgpa}</span>
            </div>

            <p className="education__courses-label mono">core_courses</p>
            <div className="education__courses">
              {education.courses.map((c) => (
                <span className="tech-tag mono" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="education__achievements card">
            <div className="education__icon education__icon--amber">
              <FiAward size={22} />
            </div>
            <p className="education__achievements-title mono">honors_and_achievements</p>
            <ul>
              {education.achievements.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
