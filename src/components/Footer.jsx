import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-name">Dushyanth Pragada</span>
            <span className="footer-role">Full-Stack Developer · React · Flask · MySQL</span>
          </div>
          <div className="footer-links">
            <a href="mailto:dushyanthpragada9@gmail.com" className="footer-link">Email</a>
            <a href="https://github.com/dushyanth96" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
            <a href="https://www.linkedin.com/in/dushyanthpragada/" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="footer-link">Resume</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {currentYear} Dushyanth Pragada. Built with React + Vite.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
