import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import './Projects.css';

function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">All Projects</h2>
        <p className="projects-intro">
          Each project was built end-to-end — from API design to frontend implementation.
          No starter kits, no clones.
        </p>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
