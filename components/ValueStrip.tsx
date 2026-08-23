export default function ValueStrip() {
  const items = [
    { title: "Interactive Labs", desc: "Hands-on simulations for core GCE experiments" },
    { title: "Aligned Syllabus", desc: "Matches O-Level & A-Level practical requirements" },
    { title: "Teacher Tools", desc: "Assign, track and assess student progress" },
  ];
  return (
    <div className="value-strip">
      {items.map((it) => (
        <div key={it.title} className="value-card">
          <h4>{it.title}</h4>
          <p>{it.desc}</p>
        </div>
      ))}
    </div>
  );
}
