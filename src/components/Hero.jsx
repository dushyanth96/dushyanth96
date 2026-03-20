import './Hero.css';

function Hero() {
  return (
    <header id="home" className="hero section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-tag">
            <span className="hero-tag-dot"></span>
            Available for Internships
          </div>
          <h1 className="hero-title">Dushyanth Pragada</h1>
          <p className="hero-subtitle">
            Full-Stack Developer{' '}
            <span className="hero-subtitle-stack">React · Flask · MySQL</span>
          </p>
          <p className="hero-description">
            I build full-stack web applications with API integration, authentication systems,
            and database-driven functionality using React and Flask. Focused on backend logic,
            real-world features, and scalable web application architecture.
          </p>
          <div className="hero-buttons">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-resume"
              id="hero-resume"
            >
              ↓ Resume
            </a>
            <a
              href="https://github.com/dushyanth96"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              id="hero-github"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to about">
        <span className="scroll-arrow"></span>
      </a>
    </header>
  );
}

export default Hero;
