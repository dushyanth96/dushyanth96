import './About.css';

function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <p>
            I'm a 2nd-year B.Tech student passionate about building full-stack web applications 
            that solve real-world problems. My focus is on creating seamless user experiences 
            with React on the frontend and robust Flask APIs on the backend.
          </p>
          <p>
            I specialize in integrating RESTful APIs, managing databases with MySQL, and 
            implementing clean, maintainable code. I'm constantly learning new technologies 
            and best practices to improve my craft and deliver high-quality solutions.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
