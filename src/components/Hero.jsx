import './Hero.css';

function Hero() {
  return (
    <header id="home" className="hero section">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Your Name</h1>
          <p className="hero-subtitle">Full-Stack Web Developer (React + Flask)</p>
          <p className="hero-description">
            Building modern, scalable web applications with clean code and intuitive user experiences. 
            Passionate about creating efficient solutions that make a difference.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
