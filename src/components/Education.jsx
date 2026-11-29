import FadeIn from "./FadeIn";
import { FaGraduationCap } from "react-icons/fa";

// Education shown on its own timeline section, separate from Experience.
function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
        </FadeIn>

        <div className="timeline">
          <FadeIn>
            <div className="timeline-item">
              <span className="timeline-dot">
                <FaGraduationCap />
              </span>
              <div className="timeline-card">
                <div className="card-header">
                  <h3>
                    Bachelor of Computer Applications (BCA) — University of
                    Technology, Jaipur
                  </h3>
                  <span className="card-date">2021 – 2025</span>
                </div>
                <p>
                  Relevant coursework: Data Structures, Database Management
                  Systems, Operating Systems, Web Technologies.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export default Education;
