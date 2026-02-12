import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">
          © {currentYear} Your Name. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
