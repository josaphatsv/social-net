import { Link } from 'react-router-dom';
import { formatHandle, getInitials } from '../utils/formatters';

export default function UserCard({ user }) {
  return (
    <article className="feed-item">
      <div className="avatar" aria-hidden="true">
        {getInitials(user.name)}
      </div>

      <div className="feed-content">
        <div className="user-row">
          <div className="user-details">
            <div className="feed-meta">
              <span className="author-name">{user.name}</span>
              <span className="author-handle">{formatHandle(user.username, user.id)}</span>
            </div>
            <span className="user-company">📧 {user.email}</span>
            <span className="user-company">
              🏢 {user.company?.name || 'Empresa no registrada'}
            </span>
          </div>

          <Link to={`/users/${user.id}`} className="btn btn-primary">
            Ver publicaciones
          </Link>
        </div>

        {user.company?.catchPhrase && (
          <p className="user-catchphrase">“{user.company.catchPhrase}”</p>
        )}
      </div>
    </article>
  );
}
