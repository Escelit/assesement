export default function HatchCard({ item, onLike }) {
  return (
    <article className="card">
      <div className="card-header">
        <h2>{item.title}</h2>
        <span className={`badge badge-${item.category.toLowerCase()}`}>
          {item.category}
        </span>
      </div>
      <p className="card-description">{item.description}</p>
      <div className="card-actions">
        <button
          type="button"
          className="btn btn-like"
          onClick={() => onLike(item.id)}
          aria-label={`Like ${item.title}`}
        >
          &hearts; {item.likes}
        </button>
      </div>
    </article>
  );
}
