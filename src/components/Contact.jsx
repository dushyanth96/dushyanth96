import './Contact.css';

function Contact() {
  const contactLinks = [
    {
      label: "Email",
      value: "dushyanthpragada9@gmail.com",
      href: "mailto:dushyanthpragada9@gmail.com",
      icon: "✉️",
      action: "Send Email"
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/dushyanthpragada",
      href: "https://www.linkedin.com/in/dushyanthpragada/",
      icon: "💼",
      action: "View Profile"
    },
    {
      label: "GitHub",
      value: "github.com/dushyanth96",
      href: "https://github.com/dushyanth96",
      icon: "💻",
      action: "View Repos"
    }
  ];

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-intro">
          Available for internships from <strong>May 2026.</strong> Response within 24 hours.
        </p>

        <div className="contact-grid">
          {contactLinks.map((item, i) => (
            <a
              key={i}
              href={item.href}
              target={item.href.startsWith('mailto') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-card-icon">{item.icon}</div>
              <div className="contact-card-body">
                <span className="contact-card-label">{item.label}</span>
                <span className="contact-card-value">{item.value}</span>
              </div>
              <span className="contact-card-action">{item.action} →</span>
            </a>
          ))}
        </div>

        <div className="contact-cta">
          <a
            href="mailto:dushyanthpragada9@gmail.com"
            className="btn btn-primary contact-email-btn"
            id="contact-email-cta"
          >
            ✉️ Send Me an Email
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
