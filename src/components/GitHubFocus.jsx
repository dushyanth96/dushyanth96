import './GitHubFocus.css';

function GitHubFocus() {
  const focusAreas = [
    {
      icon: "🗂️",
      title: "Structured Repositories",
      desc: "Organized project code with clear structure, documentation, and commit history."
    },
    {
      icon: "🔌",
      title: "API Integration",
      desc: "Building systems that connect frontend interfaces to live data via REST APIs."
    },
    {
      icon: "🔐",
      title: "Authentication Systems",
      desc: "Implementing secure login flows and backend session management with Flask."
    },
    {
      icon: "🛢️",
      title: "Database-Driven Apps",
      desc: "Designing MySQL schemas and integrating database logic into full-stack applications."
    }
  ];

  return (
    <section id="github-focus" className="github-focus section">
      <div className="container">
        <h2 className="section-title">GitHub &amp; Development Focus</h2>
        <p className="github-focus-intro">
          I actively maintain structured GitHub repositories with clean code, proper documentation,
          and continuous feature improvements. My development focus is on building full-stack
          applications, implementing authentication systems, integrating APIs, and improving backend
          logic for real-world functionality.
        </p>
        <div className="focus-grid">
          {focusAreas.map((area, index) => (
            <div key={index} className="focus-card">
              <div className="focus-icon">{area.icon}</div>
              <h3 className="focus-title">{area.title}</h3>
              <p className="focus-desc">{area.desc}</p>
            </div>
          ))}
        </div>
        <div className="github-cta">
          <a
            href="https://github.com/dushyanth96"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            id="github-profile-link"
          >
            View GitHub Profile →
          </a>
        </div>
      </div>
    </section>
  );
}

export default GitHubFocus;
