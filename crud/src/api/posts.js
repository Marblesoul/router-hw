const API_URL = 'http://localhost:7070/posts';

async function request(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function getPosts() {
  return request(API_URL);
}

export async function getPost(id) {
  const data = await request(`${API_URL}/${id}`);
  return data.post;
}

export function createPost(content) {
  return request(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id: 0,
      content,
    }),
  });
}

export function updatePost(id, content) {
  return request(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id: Number(id),
      content,
    }),
  });
}

export function deletePost(id) {
  return request(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
}
