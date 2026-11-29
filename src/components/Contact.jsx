import { useState } from "react";
import FadeIn from "./FadeIn";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-wrap">
          <FadeIn>
            <div className="contact-left">
              <h2 className="contact-heading">
                Let&apos;s Build Something <span className="gradient-text">Together</span>
              </h2>

              <p className="contact-text">
                Whether you have a question about my work or just want to talk
                about tech — reach out. I am currently open to developer
                internships and entry-level roles.
              </p>

              <a className="info-box" href="mailto:devesh.chahar008@gmail.com">
                <span className="info-box-icon">
                  <FaEnvelope />
                </span>
                <span>
                  <span className="info-box-label">Email me at</span>
                  <span className="info-box-value">devesh.chahar008@gmail.com</span>
                </span>
              </a>

              <div className="info-box">
                <span className="info-box-icon">
                  <FaMapMarkerAlt />
                </span>
                <span>
                  <span className="info-box-label">Based in</span>
                  <span className="info-box-value">Jaipur, Rajasthan, India</span>
                </span>
              </div>

              <div className="social-squares">
                <a
                  className="social-square"
                  href="https://github.com/deveshchahar08"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  className="social-square"
                  href="https://www.linkedin.com/in/devesh-chahar-347400219"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="form-card">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="johndoe@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me about your project..."
                    rows="6"
                    value={form.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn" disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

                {status === "success" && (
                  <p className="form-status success">
                    Message sent successfully. I will get back to you soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="form-status error">
                    Something went wrong. Please try again, or email me directly.
                  </p>
                )}
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export default Contact;
