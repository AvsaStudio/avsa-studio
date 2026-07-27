const API = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export async function request(path, options = {}) {
  const token = sessionStorage.getItem('avsa_admin_token');
  const response = await fetch(`${API}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    },
    ...options,
  });
  if (!response.ok) throw new Error((await response.json()).error || 'Request failed');
  return response.status === 204 ? null : response.json();
}
