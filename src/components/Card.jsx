export function Card({ title, meta, status, body, actions }) {
  return (
    <article className="item">
      <div>
        <h3>{title}</h3>
        <p>{meta}</p>
        {body && <p className="body">{body}</p>}
      </div>
      <div className="item-side">
        <span className="pill">{status}</span>
        {actions}
      </div>
    </article>
  );
}
