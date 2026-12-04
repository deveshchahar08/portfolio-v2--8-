import FadeIn from "./FadeIn";
import { FaLayerGroup, FaPlug, FaRocket } from "react-icons/fa";

const highlights = [
  { icon: <FaLayerGroup />, text: "Full-Stack Features" },
  { icon: <FaPlug />, text: "REST APIs & JWT Auth" },
  { icon: <FaRocket />, text: "Live Product on Custom Domain" },
];

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="about-card">
            <p>
              I am a BCA graduate and a MERN Stack Developer. I completed an
              internship at REGex Software, Jaipur (July – December 2025),
              where I built
              full-stack features using React.js, Node.js, Express.js and
              MongoDB.
            </p>
            <p>
              I enjoy building practical web applications, from the user
              interface to the API and the database. I am currently looking
              for a developer internship or an entry-level role where I can
              contribute to real projects and keep learning on the job.
            </p>

            <div className="highlight-row">
              {highlights.map((chip) => (
                <div className="highlight-chip" key={chip.text}>
                  <span className="highlight-icon">{chip.icon}</span>
                  {chip.text}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default About;
