import React, { useEffect, useState } from "react";
import "./index.css";

export default function App() {
  const [repos, setRepos] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    fetch("https://api.github.com/users/Uday-sharma9/repos")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const sorted = data.sort((a, b) =>
            b.updated_at.localeCompare(a.updated_at)
          );
          setRepos(sorted.slice(0, 6));
        }
      });

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ["about", "skills", "projects", "education", "contact"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActive(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const resumeUrl = "/GeneralisedCV12314157. docx.pdf";

  return (
    <div>
      <div className="bg-glow"></div>
      <div className="scorpion"></div>

      <header className={scrolled ? "scrolled" : ""}>
        <div className="container header-inner">
          <a href="#about" className="logo">UDAY.</a>

          <nav>
            {["about", "skills", "projects", "education", "contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  className={`nav-link ${active === item ? "active" : ""}`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              )
            )}
          </nav>
        </div>
      </header>

      <main className="container">
        {/* ABOUT */}
        <section id="about" className="hero">
          <div style={{ textAlign: "center" }}>
            <div className="profile-img-container">
              <img 
                src="/profile.jpg" 
                alt="Uday Sharma" 
                className="profile-img"
                onError={(e) => e.target.style.display = 'none'}
              />
            </div>
            <h1 className="hero-title">Uday Sharma</h1>
            <p style={{ color: "var(--primary)", fontWeight: "700", marginBottom: "1.5rem" }}>
              MERN Stack Developer • 3rd Year B.Tech CSE
            </p>
            <p style={{ maxWidth: "700px", margin: "0 auto", color: "var(--text-muted)", fontSize: "1.1rem" }}>
              I craft professional, scalable, and high-performance web solutions. 
              My focus is on writing clean, maintainable code and solving complex problems with elegant architecture.
            </p>

            <div className="btn-group">
              <a
                href={resumeUrl}
                download="Uday_Sharma_Resume.pdf"
                className="btn btn-primary"
              >
                Download Resume
              </a>

              <a
                href="https://github.com/Uday-sharma9"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                GitHub Profile
              </a>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <h2 className="section-title">Technical Expertise</h2>
          <div className="grid">
            <SkillCard title="Languages" items={["C++", "JavaScript", "PHP", "C"]} />
            <SkillCard title="Frontend" items={["React.js", "Vite", "HTML5", "CSS3"]} />
            <SkillCard title="Backend" items={["Node.js", "Express.js", "REST APIs"]} />
            <SkillCard title="Tools & DB" items={["MongoDB", "MySQL", "Git & GitHub"]} />
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <h2 className="section-title">Featured Work</h2>
          <div className="grid">
            {repos.map((repo) => (
              <ProjectCard key={repo.id} repo={repo} />
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education">
          <h2 className="section-title">Education</h2>
          <div className="timeline">
            <TimelineItem 
              year="2023 — Present" 
              title="B.Tech Computer Science" 
              subtitle="Lovely Professional University • CGPA: 7.0" 
            />
            <TimelineItem 
              year="2022 — 2023" 
              title="Intermediate (Class XII)" 
              subtitle="Score: 87%" 
            />
            <TimelineItem 
              year="2020 — 2021" 
              title="Matriculation (Class X)" 
              subtitle="Score: 63%" 
            />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-grid">
            <div>
              <h3 style={{ color: "#fff", marginBottom: "1rem" }}>Let's Build Something Great</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
                I am currently looking for internship and career opportunities. If you have a question or just want to say hi, my inbox is always open.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p><strong>Email:</strong> udaypbx9@gmail.com</p>
                <p><strong>Phone:</strong> +91 9478870224</p>
              </div>
            </div>

            <form className="glass-card">
              <div className="form-group">
                <input className="input" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <input className="input" placeholder="Your Email" />
              </div>
              <div className="form-group">
                <textarea className="textarea" placeholder="How can I help you?"></textarea>
              </div>
              <button className="btn btn-primary" style={{ width: "100%" }}>Send Message</button>
            </form>
          </div>
        </section>
      </main>

      <footer style={{ padding: "4rem 0", textAlign: "center", borderTop: "1px solid var(--border)", marginTop: "4rem" }}>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          &copy; {new Date().getFullYear()} Uday Sharma. Built with Professionalism & Passion.
        </p>
      </footer>
    </div>
  );
}

/* SUB-COMPONENTS */

const SkillCard = ({ title, items }) => (
  <div className="glass-card">
    <h3 style={{ color: "var(--primary)", marginBottom: "1rem", fontSize: "1.2rem" }}>{title}</h3>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      {items.map(item => (
        <span key={item} style={{ color: "var(--text-main)", background: "rgba(255,255,255,0.05)", padding: "0.3rem 0.6rem", borderRadius: "6px", fontSize: "0.85rem" }}>
          {item}
        </span>
      ))}
    </div>
  </div>
);

const ProjectCard = ({ repo }) => (
  <div className="glass-card project-card">
    <h3 className="project-title">{repo.name.replace(/-/g, " ")}</h3>
    <p className="project-desc">
      {repo.description || "A professional web application showcasing technical proficiency and clean code standards."}
    </p>
    <div className="project-footer">
      <span className="tag">{repo.language || "Web"}</span>
      <a 
        href={repo.html_url} 
        target="_blank" 
        rel="noreferrer" 
        className="nav-link" 
        style={{ fontSize: "0.9rem", color: "var(--primary)" }}
      >
        View Code →
      </a>
    </div>
  </div>
);

const TimelineItem = ({ year, title, subtitle }) => (
  <div className="timeline-item">
    <div className="timeline-dot"></div>
    <div className="timeline-content">
      <span className="timeline-year">{year}</span>
      <h3>{title}</h3>
      <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{subtitle}</p>
    </div>
  </div>
);