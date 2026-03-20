import './FeaturedProject.css';

function FeaturedProject() {
  return (
    <section id="featured" className="featured-project section">
      <div className="container">
        <div className="featured-card">
          <div className="featured-header">
            <div className="featured-badge">⭐ Featured Project</div>
            <div className="featured-status">Live</div>
          </div>
          <div className="featured-content">
            <div className="featured-text">
              <h2 className="featured-title">Movie Finder</h2>
              <p className="featured-problem">
                Full-stack movie discovery application built using React (frontend) and Flask (backend)
                with user authentication and favorites management. Integrated external REST APIs for
                real-time movie data fetching, secure login functionality, and personalized user experience.
              </p>
              <div className="featured-meta">
                <div className="featured-meta-item">
                  <span className="featured-meta-label">Stack</span>
                  <div className="featured-tags">
                    {["React", "Flask", "Authentication", "REST API", "Favorites System"].map((t, i) => (
                      <span key={i} className="tech-badge">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="featured-meta-item">
                  <span className="featured-meta-label">Built with</span>
                  <div className="featured-tags">
                    {["User Authentication", "Favorites System", "Real-time Search", "Responsive Layout"].map((f, i) => (
                      <span key={i} className="feature-tag">{f}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="featured-links">
                <a
                  href="https://moviefinder.skillgrox.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  id="featured-live-demo"
                >
                  Live Demo →
                </a>
                <a
                  href="https://github.com/dushyanth96/MovieFinder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  id="featured-github"
                >
                  View Code
                </a>
              </div>
            </div>
            <div className="featured-image-wrapper">
              <div className="featured-image-overlay">
                <span>moviefinder.skillgrox.site</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=700&h=480&fit=crop"
                alt="Movie Finder App screenshot"
                className="featured-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProject;
