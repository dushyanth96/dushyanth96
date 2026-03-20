import './About.css';

function About() {
  const highlights = [
    { label: "Primary Stack", value: "React · Flask · MySQL" },
    { label: "Focus", value: "Full-Stack Web Apps" },
    { label: "Availability", value: "Open to Internships" },
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-layout">
          <div className="about-text">
            <p>
              I am a full-stack focused student developer who prioritizes practical building over
              tutorial-only learning. I primarily work with React for frontend and Flask for backend
              development, focusing on API integration, authentication systems, and scalable web
              application structure.
            </p>
            <p>
              I learn through hands-on projects, developer communities, and continuous experimentation
              with real-world features instead of only theoretical concepts. My goal is to gain
              internship experience where I can contribute to real products, improve engineering
              skills, and grow in collaborative development environments.
            </p>
          </div>
          <div className="about-highlights">
            {highlights.map((item, i) => (
              <div key={i} className="about-highlight-card">
                <span className="about-highlight-label">{item.label}</span>
                <span className="about-highlight-value">{item.value}</span>
              </div>
            ))}
            <a
              href="https://github.com/dushyanth96"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary about-github-btn"
            >
              View GitHub →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
