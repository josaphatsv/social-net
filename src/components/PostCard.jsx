import { Link } from 'react-router-dom';
import { formatHandle, getInitials } from '../utils/formatters';

export default function PostCard({ post, author, onEdit, onDelete, showActions = true }) {
  const authorName = author?.name || `Usuario #${post.userId}`;
  const authorHandle = formatHandle(author?.username, post.userId);

  return (
    <article className="feed-item">
      <div className="avatar" aria-hidden="true">
        {getInitials(authorName)}
      </div>

      <div className="feed-content">
        <div className="feed-meta">
          <Link to={`/users/${post.userId}`} className="author-name">
            {authorName}
          </Link>
          <span className="author-handle">{authorHandle}</span>
          {post.category && <span className="post-badge">{post.category}</span>}
          {!post.category && <span className="author-handle">· #{post.id}</span>}
        </div>

        <h3 className="post-title">{post.title}</h3>
        <p className="post-body">{post.body}</p>
        {post.source && <p className="post-source">Fuente: {post.source}</p>}

        {showActions && (
          <div className="post-actions">
            <button
              type="button"
              className="btn btn-accent-ghost"
              onClick={() => onEdit(post)}
            >
              Editar
            </button>
            <button
              type="button"
              className="btn btn-danger-ghost"
              onClick={() => onDelete(post.id)}
            >
              Eliminar
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
