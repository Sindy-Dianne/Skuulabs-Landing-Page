export default function ExperimentSection() {
  const experiments = [
    { name: "Titration (Chemistry)", id: "chem-1" },
    { name: "Cell Osmosis (Biology)", id: "bio-1" },
    { name: "Projectile Motion (Physics)", id: "phys-1" },
  ];
  return (
    <section id="experiments" className="experiments container">
      <h2>Sample Experiments</h2>
      <div className="exp-grid">
        {experiments.map((e) => (
          <div key={e.id} className="exp-card">
            <div className="exp-thumb" aria-hidden />
            <h4>{e.name}</h4>
            <p className="small">Aligned to GCE practical tasks</p>
          </div>
        ))}
      </div>
    </section>
  );
}
