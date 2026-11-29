import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import FadeIn from "./FadeIn";
import projects from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">
            My <span className="gradient-text">Projects</span>
          </h2>
        </FadeIn>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.15 }}
              whileHover={{ scale: 1.01 }}
            >
              {/* Mock browser window header */}
              <div className="browser-bar">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
                <span className="url-bar">{project.displayUrl}</span>
              </div>

              {/* Screenshot cover (gradient cover as fallback) */}
              {project.image ? (
                <div className="project-cover">
                  <img src={project.image} alt={project.title} />
                </div>
              ) : (
                <div className={`project-cover project-cover-gradient ${project.coverClass}`}>
                  <h3>{project.title}</h3>
                </div>
              )}

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <div className="chip-wrap">
                  {project.tech.split("|").map((tech) => (
                    <span className="chip chip-small" key={tech.trim()}>
                      {tech.trim()}
                    </span>
                  ))}
                </div>

                <ul className="project-points">
                  {project.description.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="project-buttons">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                    >
                      <FaExternalLinkAlt /> Live Site
                    </a>
                  )}
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
