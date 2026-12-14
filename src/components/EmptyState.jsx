export default function EmptyState({ title, description, action }) {
  return (
    <div className="state-box" role="status">
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}
