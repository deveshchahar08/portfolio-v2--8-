import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaMapMarkerAlt, FaDownload } from "react-icons/fa";

const roles = [
  "MERN Stack Developer",
  "React Developer",
  "Node.js Developer",
  "Full-Stack Developer",
];

const badges = ["Open for Job", "Open for Internship"];

const stats = [
  { value: "5+ Months", label: "Internship Experience" },
  { value: "3", label: "Live Projects Deployed" },
  { value: "10+", label: "Technologies Worked With" },
];

// Simple container/child variants so the hero pieces rise in one by one.
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [badgeIndex, setBadgeIndex] = useState(0);

  // Cycle the role line every 2 seconds.
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  // Cycle the badge line every 2 seconds, just like the role line.
  useEffect(() => {
    const timer = setInterval(() => {
      setBadgeIndex((prev) => (prev + 1) % badges.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      <div className="container">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item}>
            <span className="badge-clip">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={badgeIndex}
                  className="badge"
                  initial={{ y: "130%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-130%" }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                >
                  <span className="badge-dot"></span>
                  {badges[badgeIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.p>

          <motion.h1 variants={item} className="hero-name">
            Devesh <span className="gradient-text">Chahar</span>
          </motion.h1>

          <motion.h2 variants={item} className="hero-role">
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="role-text"
            >
              {roles[roleIndex]}
            </motion.span>
          </motion.h2>

          <motion.p variants={item} className="hero-location">
            <FaMapMarkerAlt /> Jaipur, Rajasthan
          </motion.p>

          <motion.p variants={item} className="hero-intro">
            I build full-stack web applications with React, Node.js, Express
            and MongoDB, and I have launched my own live website, CricCast.
          </motion.p>

          <motion.div variants={item} className="hero-buttons">
            <a
              href="https://github.com/deveshchahar08"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/devesh-chahar-347400219"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <FaLinkedin /> LinkedIn
            </a>
            <a
              href="/Devesh-Chahar-Resume.pdf"
              download
              className="btn btn-outline"
            >
              <FaDownload /> Resume
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
          </motion.div>

          <motion.div variants={item} className="stats-row">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
