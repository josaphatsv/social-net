import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AlertBanner from '../components/AlertBanner';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import PostCard from '../components/PostCard';
import { getPostsByUser, getUserById } from '../services/api';
import { formatHandle, getInitials } from '../utils/formatters';

export default function UserDetailPage() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadUserDetail() {
      setLoading(true);
      setError('');
      try {
        const [userData, userPosts] = await Promise.all([
          getUserById(userId),
          getPostsByUser(userId),
        ]);
        if (active) {
          setUser(userData);
          setPosts(Array.isArray(userPosts) ? userPosts : []);
        }
      } catch (err) {
        if (active) {
          setUser(null);
          setPosts([]);
          setError(err.message || 'No se pudo cargar el detalle del usuario.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadUserDetail();
    return () => {
      active = false;
    };
  }, [userId]);

  return (
    <div>
      <header className="sticky-header">
        <div>
          <h1>{user ? user.name : 'Detalle de usuario'}</h1>
          <p className="sticky-subtitle">{posts.length} publicaciones</p>
        </div>
        <Link to="/users" className="btn btn-secondary">
          ← Usuarios
        </Link>
      </header>

      <AlertBanner type="error" message={error} onClose={() => setError('')} />

      {loading ? (
        <LoadingState message="Cargando perfil y publicaciones..." />
      ) : !user ? (
        <EmptyState
          title="No hay datos disponibles para este usuario"
          description="El perfil solicitado no existe o no pudo cargarse en este momento."
          action={
            <Link to="/users" className="btn btn-primary">
              Volver a Usuarios
            </Link>
          }
        />
      ) : (
        <>
          <div className="profile-banner" aria-hidden="true" />
          <section className="profile-header" aria-label="Información del perfil">
            <div className="profile-top-row">
              <div className="avatar avatar-lg" aria-hidden="true">
                {getInitials(user.name)}
              </div>
              <Link to="/posts" className="btn btn-secondary">
                Ir al feed general
              </Link>
            </div>

            <h2 className="profile-name">{user.name}</h2>
            <span className="author-handle">{formatHandle(user.username, user.id)}</span>

            <div className="profile-meta-list">
              <span>📧 {user.email}</span>
              <span>🏢 {user.company?.name || 'Sin empresa'}</span>
              {user.website && <span>🌐 {user.website}</span>}
            </div>
          </section>

          {posts.length === 0 ? (
            <EmptyState
              title="Este usuario no tiene publicaciones disponibles"
              description={`Aún no hay publicaciones registradas para ${user.name}.`}
              action={
                <Link to="/posts" className="btn btn-primary">
                  Crear una publicación
                </Link>
              }
            />
          ) : (
            <section aria-label="Publicaciones del usuario">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  author={user}
                  showActions={false}
                />
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
}
