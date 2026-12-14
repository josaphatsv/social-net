import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App, { AppRoutes } from '../App';

const MOCK_USERS = [
  {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',
    website: 'hildegard.org',
    company: { name: 'Romaguera-Crona', catchPhrase: 'Multi-layered client-server neural-net' },
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shanna@melissa.tv',
    website: 'anastasia.net',
    company: { name: 'Deckow-Crist', catchPhrase: 'Proactive didactic contingency' },
  },
];

const MOCK_POSTS = [
  {
    id: 1,
    userId: 1,
    title: 'Primera publicación',
    body: 'Contenido inicial de prueba.',
  },
  {
    id: 2,
    userId: 2,
    title: 'Segunda publicación',
    body: 'Otro contenido de ejemplo.',
  },
];

function mockFetchImplementation(overrides = {}) {
  return vi.fn(async (url, options = {}) => {
    const method = (options.method || 'GET').toUpperCase();

    if (overrides.handler) {
      const custom = await overrides.handler(url, method, options);
      if (custom) return custom;
    }

    if (url.endsWith('/users') && method === 'GET') {
      return { ok: true, json: async () => MOCK_USERS };
    }
    if (url.endsWith('/users/1') && method === 'GET') {
      return { ok: true, json: async () => MOCK_USERS[0] };
    }
    if (url.endsWith('/users/2') && method === 'GET') {
      return { ok: true, json: async () => MOCK_USERS[1] };
    }
    if (url.endsWith('/posts') && method === 'GET') {
      return { ok: true, json: async () => MOCK_POSTS };
    }
    if (url.includes('/posts?userId=1') && method === 'GET') {
      return { ok: true, json: async () => [MOCK_POSTS[0]] };
    }
    if (url.includes('/posts?userId=2') && method === 'GET') {
      return { ok: true, json: async () => [] };
    }
    if (url.endsWith('/posts') && method === 'POST') {
      const body = JSON.parse(options.body);
      return { ok: true, json: async () => ({ id: 101, ...body }) };
    }
    if (url.match(/\/posts\/\d+$/) && method === 'PUT') {
      const body = JSON.parse(options.body);
      return { ok: true, json: async () => body };
    }
    if (url.match(/\/posts\/\d+$/) && method === 'DELETE') {
      return { ok: true, json: async () => ({}) };
    }

    return { ok: false, status: 404, json: async () => ({}) };
  });
}

describe('social_net', () => {
  beforeEach(() => {
    window.localStorage.clear();
    global.fetch = mockFetchImplementation();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders HomePage with links to Usuarios and Publicaciones and toggles dark/light theme', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Inicio' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explorar Usuarios/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ver Publicaciones/i })).toBeInTheDocument();
    expect(screen.queryByText(/Estado de conexión/i)).not.toBeInTheDocument();

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    const toggleButtons = screen.getAllByRole('button', { name: /Cambiar a modo claro/i });
    await user.click(toggleButtons[0]);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('displays users with name, email, company, and link to user posts', async () => {
    render(
      <MemoryRouter
        initialEntries={['/users']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes theme="dark" onToggleTheme={() => {}} />
      </MemoryRouter>
    );

    expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText(/Sincere@april\.biz/)).toBeInTheDocument();
    expect(screen.getByText(/Romaguera-Crona/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Ver publicaciones/i })).toHaveLength(2);
  });

  it('validates empty fields, creates, edits, and deletes posts with clear feedback messages', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter
        initialEntries={['/posts']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes theme="dark" onToggleTheme={() => {}} />
      </MemoryRouter>
    );

    const newsHeadline =
      'BepiColombo entra en órbita de Mercurio y separa sus dos módulos científicos';
    expect(await screen.findByText(newsHeadline)).toBeInTheDocument();
    expect(screen.queryByText('Primera publicación')).not.toBeInTheDocument();

    // Attempt empty submission
    await user.click(screen.getByRole('button', { name: /^Publicar$/i }));
    expect(screen.getByText(/El título es obligatorio/i)).toBeInTheDocument();
    expect(screen.getByText(/El contenido es obligatorio/i)).toBeInTheDocument();

    // Create valid post
    await user.type(screen.getByLabelText(/Título/i), 'Nuevo post');
    await user.type(screen.getByLabelText(/Contenido/i), 'Texto del nuevo post');
    await user.click(screen.getByRole('button', { name: /^Publicar$/i }));

    expect(await screen.findByText('Publicación creada correctamente.')).toBeInTheDocument();
    expect(screen.getByText('Nuevo post')).toBeInTheDocument();

    // Edit post
    const newsPostCard = screen.getByText(newsHeadline).closest('article');
    await user.click(within(newsPostCard).getByRole('button', { name: /Editar/i }));

    const titleInput = screen.getByLabelText(/Título/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'Post actualizado');
    await user.click(screen.getByRole('button', { name: /Guardar cambios/i }));

    expect(await screen.findByText('Publicación editada correctamente.')).toBeInTheDocument();
    expect(screen.getByText('Post actualizado')).toBeInTheDocument();

    // Delete post
    const createdPostCard = screen.getByText('Nuevo post').closest('article');
    await user.click(within(createdPostCard).getByRole('button', { name: /Eliminar/i }));

    expect(await screen.findByText('Publicación eliminada correctamente.')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Nuevo post')).not.toBeInTheDocument();
    });

    // Switch to Comunidad tab to confirm GET /posts items are accessible
    await user.click(screen.getByRole('tab', { name: /Comunidad/i }));
    expect(await screen.findByText('Primera publicación')).toBeInTheDocument();
  });

  it('shows filtered posts on UserDetailPage and friendly empty message when user has no posts', async () => {
    render(
      <MemoryRouter
        initialEntries={['/users/1']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes theme="dark" onToggleTheme={() => {}} />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Leanne Graham' })
    ).toBeInTheDocument();
    expect(await screen.findByText('Primera publicación')).toBeInTheDocument();
    expect(screen.queryByText('Segunda publicación')).not.toBeInTheDocument();
  });

  it('shows friendly empty message when a user has no publications', async () => {
    render(
      <MemoryRouter
        initialEntries={['/users/2']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes theme="dark" onToggleTheme={() => {}} />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ervin Howell' })
    ).toBeInTheDocument();
    expect(
      await screen.findByText('Este usuario no tiene publicaciones disponibles')
    ).toBeInTheDocument();
  });

  it('shows empty state message when no posts are available', async () => {
    global.fetch = mockFetchImplementation({
      handler: async (url, method) => {
        if (url.endsWith('/posts') && method === 'GET') {
          return { ok: true, json: async () => [] };
        }
        return null;
      },
    });

    render(
      <MemoryRouter
        initialEntries={['/posts']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes theme="dark" onToggleTheme={() => {}} />
      </MemoryRouter>
    );

    expect(await screen.findByText('No hay publicaciones disponibles')).toBeInTheDocument();
  });
});
