import { useEffect, useState } from 'react';

export default function PostForm({
  users = [],
  editingPost = null,
  isSubmitting = false,
  onSubmit,
  onCancelEdit,
}) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState('1');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title || '');
      setBody(editingPost.body || '');
      setUserId(String(editingPost.userId || '1'));
      setErrors({});
    } else {
      setTitle('');
      setBody('');
      setUserId(users[0]?.id ? String(users[0].id) : '1');
      setErrors({});
    }
    // Only reset the form when entering or leaving edit mode.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingPost]);

  useEffect(() => {
    if (!editingPost && users.length > 0) {
      setUserId((prev) =>
        users.some((user) => String(user.id) === prev) ? prev : String(users[0].id)
      );
    }
  }, [editingPost, users]);

  function validate() {
    const nextErrors = {};
    if (!title.trim()) {
      nextErrors.title = 'El título es obligatorio y no puede estar vacío.';
    }
    if (!body.trim()) {
      nextErrors.body = 'El contenido es obligatorio y no puede estar vacío.';
    }
    if (!userId) {
      nextErrors.userId = 'Selecciona un autor.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    const succeeded = await onSubmit({
      title: title.trim(),
      body: body.trim(),
      userId: Number(userId),
    });

    if (succeeded && !editingPost) {
      setTitle('');
      setBody('');
      setErrors({});
    }
  }

  return (
    <section className="composer-box" aria-label="Formulario de publicación">
      <div className="composer-header">
        <h2>{editingPost ? 'Editar publicación' : 'Crear publicación'}</h2>
        {editingPost && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancelEdit}
            disabled={isSubmitting}
          >
            Cancelar edición
          </button>
        )}
      </div>

      <form className="form-grid" onSubmit={handleSubmit} noValidate>
        {users.length > 0 && (
          <div className="form-field">
            <label htmlFor="post-author">Autor</label>
            <select
              id="post-author"
              className={`form-control${errors.userId ? ' has-error' : ''}`}
              value={userId}
              onChange={(e) => {
                setUserId(e.target.value);
                if (errors.userId) setErrors((prev) => ({ ...prev, userId: '' }));
              }}
              disabled={isSubmitting}
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} (@{user.username})
                </option>
              ))}
            </select>
            {errors.userId && <span className="field-error">{errors.userId}</span>}
          </div>
        )}

        <div className="form-field">
          <label htmlFor="post-title">Título</label>
          <input
            id="post-title"
            type="text"
            className={`form-control${errors.title ? ' has-error' : ''}`}
            placeholder="¿Qué está pasando?"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
            }}
            disabled={isSubmitting}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="post-body">Contenido</label>
          <textarea
            id="post-body"
            rows={3}
            className={`form-control${errors.body ? ' has-error' : ''}`}
            placeholder="Escribe tu publicación aquí..."
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              if (errors.body) setErrors((prev) => ({ ...prev, body: '' }));
            }}
            disabled={isSubmitting}
          />
          {errors.body && <span className="field-error">{errors.body}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting
              ? 'Guardando...'
              : editingPost
                ? 'Guardar cambios'
                : 'Publicar'}
          </button>
        </div>
      </form>
    </section>
  );
}
