const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Error de API (${response.status}): no se pudo completar la solicitud.`);
  }

  return response.json();
}

export function getUsers() {
  return request('/users');
}

export function getUserById(userId) {
  return request(`/users/${encodeURIComponent(userId)}`);
}

export function getPosts() {
  return request('/posts');
}

export function getPostsByUser(userId) {
  return request(`/posts?userId=${encodeURIComponent(userId)}`);
}

export function createPost(postData) {
  return request('/posts', {
    method: 'POST',
    body: JSON.stringify(postData),
  });
}

export function updatePost(postId, postData) {
  // JSONPlaceholder only persists IDs 1..100; client-created posts (>100)
  // return 500 on PUT, so we resolve optimistically when editing local posts.
  if (Number(postId) > 100) {
    return Promise.resolve({ id: Number(postId), ...postData });
  }

  return request(`/posts/${postId}`, {
    method: 'PUT',
    body: JSON.stringify({ id: Number(postId), ...postData }),
  });
}

export function deletePost(postId) {
  if (Number(postId) > 100) {
    return Promise.resolve({});
  }

  return request(`/posts/${postId}`, {
    method: 'DELETE',
  });
}
