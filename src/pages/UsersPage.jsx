import { useEffect, useState } from 'react';
import AlertBanner from '../components/AlertBanner';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import UserCard from '../components/UserCard';
import { getUsers } from '../services/api';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchUsers() {
      setLoading(true);
      setError('');
      try {
        const data = await getUsers();
        if (active) {
          setUsers(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'No se pudieron cargar los usuarios.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchUsers();
    return () => {
      active = false;
    };
  }, []);

  const query = search.trim().toLowerCase();
  const filteredUsers = users.filter((user) => {
    if (!query) return true;
    return (
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.company?.name?.toLowerCase().includes(query) ||
      user.username?.toLowerCase().includes(query)
    );
  });

  return (
    <div>
      <header className="sticky-header">
        <div>
          <h1>Usuarios</h1>
          <p className="sticky-subtitle">{users.length} perfiles disponibles</p>
        </div>
      </header>

      <div className="toolbar">
        <input
          type="search"
          className="search-input"
          placeholder="Buscar por nombre, correo o empresa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Buscar usuarios"
        />
      </div>

      <AlertBanner type="error" message={error} onClose={() => setError('')} />

      {loading ? (
        <LoadingState message="Cargando usuarios..." />
      ) : filteredUsers.length === 0 ? (
        <EmptyState
          title="No hay usuarios disponibles"
          description={
            query
              ? 'No encontramos usuarios que coincidan con tu búsqueda.'
              : 'La API no devolvió usuarios para mostrar en este momento.'
          }
          action={
            query ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSearch('')}
              >
                Limpiar búsqueda
              </button>
            ) : null
          }
        />
      ) : (
        <section aria-label="Lista de usuarios">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </section>
      )}
    </div>
  );
}
