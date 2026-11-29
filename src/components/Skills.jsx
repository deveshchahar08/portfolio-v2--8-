import FadeIn from "./FadeIn";
import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiNpm,
  SiRender,
  SiJsonwebtokens,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FaCode, FaPlug } from "react-icons/fa";

// Every skill keeps its V1 name; the icon is the real brand icon where one
// exists, and a simple generic icon where it does not.
const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: <SiReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "JavaScript (ES6+)", icon: <SiJavascript /> },
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <SiCss /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Bootstrap", icon: <SiBootstrap /> },
      { name: "Context API", icon: <FaCode /> },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "REST API design", icon: <FaPlug /> },
      { name: "JWT authentication", icon: <SiJsonwebtokens /> },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "Mongoose", icon: <SiMongoose /> },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "VS Code", icon: <VscVscode /> },
      { name: "npm", icon: <SiNpm /> },
      { name: "Vercel", icon: <SiVercel /> },
      { name: "Render", icon: <SiRender /> },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">
            My <span className="gradient-text">Skills</span>
          </h2>
        </FadeIn>

        <div className="skills-grid">
          {skillGroups.map((group, groupIndex) => (
            <FadeIn key={group.title} delay={groupIndex * 0.1}>
              <motion.div className="skill-card" whileHover={{ y: -6 }}>
                <h3>{group.title}</h3>
                <div className="chip-wrap">
                  {group.skills.map((skill) => (
                    <motion.span
                      className="chip"
                      key={skill.name}
                      whileHover={{ scale: 1.06 }}
                    >
                      <span className="chip-icon">{skill.icon}</span>
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
