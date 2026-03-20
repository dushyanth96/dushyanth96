import './Skills.css';

function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      icon: "</>",
      skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
      category: "Backend",
      icon: "⚙️",
      skills: ["Flask", "REST APIs"]
    },
    {
      category: "Database",
      icon: "�️",
      skills: ["MySQL"]
    },
    {
      category: "Tools",
      icon: "🛠️",
      skills: ["Git", "GitHub", "Cloudflare Pages", "VS Code"]
    }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">Tech Stack</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">
                <span className="category-icon">{category.icon}</span>
                {category.category}
              </h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
