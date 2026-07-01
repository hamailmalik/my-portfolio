import {
  SiCplusplus,
  SiPython,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGit,
} from "react-icons/si";
import { FiGitBranch } from "react-icons/fi";
import Reveal from "./Reveal";
import { skills } from "../data/portfolioData";

const ICONS = {
  "C++": SiCplusplus,
  Python: SiPython,
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  React: SiReact,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  "Git & GitHub": SiGit,
  "Data Structures & Algorithms": FiGitBranch,
};

const CATEGORY_ORDER = ["Languages", "Web", "Backend", "Database", "Tools", "Fundamentals"];

export default function Skills() {
  const grouped = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    items: skills.filter((s) => s.category === cat),
  })).filter((g) => g.items.length);

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <Reveal>
          <p className="eyebrow mono">skills --list</p>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-desc">
            A working toolkit across languages, the web stack, and the fundamentals that hold it
            all together.
          </p>
        </Reveal>

        <div className="skills__groups">
          {grouped.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 60} className="skills__group">
              <p className="skills__group-label mono">{group.category}</p>
              <div className="skills__grid">
                {group.items.map((skill) => {
                  const Icon = ICONS[skill.name] || FiGitBranch;
                  return (
                    <div className="skill-card" key={skill.name}>
                      <div className="skill-card__top">
                        <span className="skill-card__icon">
                          <Icon size={18} />
                        </span>
                        <span className="skill-card__name">{skill.name}</span>
                        <span className="skill-card__pct mono">{skill.level}%</span>
                      </div>
                      <div className="skill-card__bar">
                        <div
                          className="skill-card__fill"
                          style={{ "--target-width": `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
