export default function Features() {
  const list = [
    { title: "Realistic Simulations", desc: "Step-through experiments with accurate visuals and data" },
    { title: "Assessment & Feedback", desc: "Instant feedback and graded practicals" },
    { title: "Teacher Dashboard", desc: "Manage classes, assignments and reports" },
  ];
  return (
    <section id="features" className="features container">
      <h2>Platform Features</h2>
      <div className="features-grid">
        {list.map((f) => (
          <div key={f.title} className="feature-card">
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
