const BASE_URL = '';

async function request(path, options = {}) {
  const token = localStorage.getItem('token');
  const headers = options.headers || {};

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || data?.message || 'Error en la comunicación con el servidor');
  }
  return data;
}

export function loginUser(email, password) {
  return request('/api/users/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function registerUser(payload) {
  return request('/api/users/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchReportes() {
  return request('/api/reportes');
}

export function fetchReporteById(id) {
  return request(`/api/reportes/${id}`);
}

export function createReporte(formData) {
  return request('/api/reportes', {
    method: 'POST',
    body: formData,
  });
}

export function updateReporte(id, formData) {
  return request(`/api/reportes/${id}`, {
    method: 'PUT',
    body: formData,
  });
}

export function deleteReporte(id) {
  return request(`/api/reportes/${id}`, {
    method: 'DELETE',
  });
}
