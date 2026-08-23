export default function UserTypes() {
  const users = [
    { title: "Students", desc: "Practice and prepare for practical exams." },
    { title: "Teachers", desc: "Assign experiments and monitor progress." },
    { title: "Schools", desc: "Improve practical learning outcomes at scale." },
  ];
  return (
    <section className="users container">
      <h2>Who Uses Skuulabs</h2>
      <div className="users-grid">
        {users.map((u) => (
          <div key={u.title} className="user-card">
            <h4>{u.title}</h4>
            <p>{u.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
