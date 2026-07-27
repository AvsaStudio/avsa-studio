import { request } from './client';
export const bookings = {
  list: () => request('/bookings'),
  create: (data) => request('/bookings', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/bookings/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/bookings/${id}`, { method: 'DELETE' }),
};
