export default function HowItWorks() {
  const steps = [
    "Select an experiment",
    "Follow step-by-step simulation",
    "Record results and get feedback",
  ];
  return (
    <section id="how" className="how container">
      <h2>How It Works</h2>
      <ol className="how-list">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </section>
  );
}
