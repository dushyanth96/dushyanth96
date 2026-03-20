import './CurrentlyLearning.css';

function CurrentlyLearning() {
  const items = [
    {
      icon: "🔐",
      title: "Backend Authentication",
      detail: "Flask sessions, JWT tokens, and bcrypt password hashing for secure user auth flows."
    },
    {
      icon: "⚛️",
      title: "Advanced React Patterns",
      detail: "Custom hooks, context architecture, code-splitting, and performance optimization."
    },
    {
      icon: "🧠",
      title: "Data Structures & Algorithms",
      detail: "Consistent practice on arrays, trees, graphs, and dynamic programming problems."
    }
  ];

  return (
    <section id="learning" className="currently-learning section">
      <div className="container">
        <h2 className="section-title">Currently Learning</h2>
        <p className="learning-intro">
          Actively deepening backend and CS fundamentals to be a stronger full-stack contributor.
        </p>
        <div className="learning-grid">
          {items.map((item, index) => (
            <div key={index} className="learning-card">
              <div className="learning-icon">{item.icon}</div>
              <div className="learning-body">
                <h3 className="learning-title">{item.title}</h3>
                <p className="learning-detail">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CurrentlyLearning;
