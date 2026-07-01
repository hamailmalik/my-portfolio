import { FiGithub, FiExternalLink } from "react-icons/fi";
import Reveal from "./Reveal";
import ProjectCover from "./ProjectCover";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal>
          <p className="eyebrow mono">ls ./projects</p>
          <h2 className="section-title">Projects</h2>
          <p className="section-desc">
            A mix of full-stack builds, desktop applications, and an applied machine-learning
            project — each one shipped end to end.
          </p>
        </Reveal>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 80} className="project-card card">
              <div className="project-card__image">
                <span className="project-card__index mono">{String(i + 1).padStart(2, "0")}</span>
                <ProjectCover projectId={project.id} />
              </div>
              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__subtitle">{project.subtitle}</p>
                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__tech">
                  {project.tech.map((t) => (
                    <span className="tech-tag mono" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    <FiGithub size={14} /> GitHub
                  </a>
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <FiExternalLink size={14} /> Live Demo
                    </a>
                  ) : (
                    <button className="btn btn-primary btn-sm" disabled>
                      <FiExternalLink size={14} /> Demo soon
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
