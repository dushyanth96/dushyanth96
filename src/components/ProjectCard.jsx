import './ProjectCard.css';

function ProjectCard({ title, description, techStack, image, liveLink, githubLink }) {
  return (
    <div className="card project-card">
      <div className="project-image-wrapper">
        <img 
          src={image} 
          alt={title} 
          className="project-image"
          loading="lazy"
        />
      </div>
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        <div className="project-tech">
          {techStack.map((tech, index) => (
            <span key={index} className="tech-badge">{tech}</span>
          ))}
        </div>
        <div className="project-links">
          <a 
            href={liveLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary btn-sm"
          >
            Live Demo
          </a>
          <a 
            href={githubLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-secondary btn-sm"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
