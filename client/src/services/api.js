import axios from 'axios';

// Get API URL from environment variable
let API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Ensure API_URL ends with /api if it doesn't already
if (!API_URL.endsWith('/api')) {
  // Remove trailing slash if present, then add /api
  API_URL = API_URL.replace(/\/$/, '') + '/api';
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Events API
export const eventsAPI = {
  getAll: (params) => api.get('/events', { params }),
  getById: (id) => api.get(`/events/${id}`),
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  delete: (id) => api.delete(`/events/${id}`),
  register: (id) => api.post(`/events/${id}/register`),
  cancelRegistration: (id) => api.delete(`/events/${id}/register`)
};

// User API
export const userAPI = {
  getVolunteerDashboard: () => api.get('/users/volunteer/dashboard'),
  getSavedEvents: () => api.get('/users/saved'),
  getCertificates: () => api.get('/users/certificates')
};

// Organization API
export const orgAPI = {
  getDashboard: () => api.get('/org/dashboard'),
  getEventRegistrations: (eventId) => api.get(`/org/events/${eventId}/registrations`),
  updateRegistrationStatus: (id, status) => api.put(`/org/registrations/${id}`, { status }),
  trackAttendance: (id, data) => api.put(`/org/registrations/${id}/attendance`, data),
  exportRegistrations: (eventId) => api.get(`/org/events/${eventId}/export`, { responseType: 'blob' })
};

// Admin API
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: (params) => api.get('/admin/users', { params }),
  approveOrganization: (id) => api.put(`/admin/approveOrg/${id}`),
  blockUser: (id, isBlocked) => api.put(`/admin/users/${id}/block`, { isBlocked }),
  getEvents: (params) => api.get('/admin/events', { params }),
  approveEvent: (id) => api.put(`/admin/events/${id}/approve`),
  deleteEvent: (id) => api.delete(`/admin/events/${id}`)
};

// Messages API
export const messagesAPI = {
  getConversations: () => api.get('/messages/conversations'),
  getMessages: (userId) => api.get(`/messages/${userId}`),
  sendMessage: (data) => api.post('/messages', data)
};

export default api;

