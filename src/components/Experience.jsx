import FadeIn from "./FadeIn";
import { FaBriefcase } from "react-icons/fa";

// Experience shown on its own timeline section.
function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">
            My <span className="gradient-text">Experience</span>
          </h2>
        </FadeIn>

        <div className="timeline">
          <FadeIn>
            <div className="timeline-item">
              <span className="timeline-dot">
                <FaBriefcase />
              </span>
              <div className="timeline-card">
                <div className="card-header">
                  <h3>MERN Stack Developer Intern — REGex Software</h3>
                  <span className="card-date">June 2025 – November 2025</span>
                </div>
                <p className="card-place">Jaipur, Rajasthan</p>
                <ul>
                  <li>
                    Built full-stack features with React.js, Node.js and
                    Express.js across the client and server layers.
                  </li>
                  <li>
                    Designed REST APIs, modelled data with MongoDB and
                    Mongoose, and implemented JWT authentication with
                    protected routes.
                  </li>
                  <li>
                    Worked with Git and GitHub and took part in code reviews,
                    debugging sessions and sprint planning.
                  </li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export default Experience;
