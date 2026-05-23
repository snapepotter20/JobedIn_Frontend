export function Dashboard({ title, stats }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="stats">
        {stats.map(([label, value]) => (
          <article className="stat" key={label}>
            <span>{label}</span>
            <strong>{value ?? "..."}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
