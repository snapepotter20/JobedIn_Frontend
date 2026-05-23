export function List({ title, items, empty, children }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="list">{items.length ? items.map(children) : <p className="empty">{empty}</p>}</div>
    </section>
  );
}
