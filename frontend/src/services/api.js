import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      // Only redirect if we're in admin area
      if (window.location.pathname.startsWith('/admin')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

// ============ Public API ============

export const publicApi = {
  // Site Config
  getConfig: () => api.get('/config'),
  
  // Activities
  getActivities: () => api.get('/activities'),
  getActivity: (slug) => api.get(`/activities/${slug}`),
  
  // Events
  getEvents: (activityId) => {
    const params = activityId ? { activity_id: activityId } : {};
    return api.get('/events', { params });
  },
  getEvent: (id) => api.get(`/events/${id}`),
  
  // Blog
  getBlogPosts: (category) => {
    const params = category ? { category } : {};
    return api.get('/blog', { params });
  },
  getBlogPost: (slug) => api.get(`/blog/${slug}`),
  
  // Board
  getBoard: () => api.get('/board'),
  getMandates: () => api.get('/mandates'),
  
  // Gallery
  getGallery: (activityId, year) => {
    const params = year ? { year } : {};
    return api.get(`/gallery/${activityId}`, { params });
  },
  
  // Museum
  getMuseumItems: () => api.get('/museum'),
  
  // Marchas
  getMarchas: () => api.get('/marchas'),
  getMarcha: (year) => api.get(`/marchas/${year}`),
  
  // Repertoire
  getRepertoire: (activityId) => {
    const params = activityId ? { activity_id: activityId } : {};
    return api.get('/repertoire', { params });
  },
  
  // Contact
  submitContact: (data) => api.post('/contact', data),
};

// ============ Admin API ============

export const adminApi = {
  // Auth
  getCurrentUser: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
  
  // Activities
  getActivities: () => api.get('/admin/activities'),
  createActivity: (data) => api.post('/admin/activities', data),
  updateActivity: (id, data) => api.put(`/admin/activities/${id}`, data),
  deleteActivity: (id) => api.delete(`/admin/activities/${id}`),
  
  // Events
  getEvents: () => api.get('/admin/events'),
  createEvent: (data) => api.post('/admin/events', data),
  updateEvent: (id, data) => api.put(`/admin/events/${id}`, data),
  deleteEvent: (id) => api.delete(`/admin/events/${id}`),
  
  // Blog
  getBlogPosts: () => api.get('/admin/blog'),
  createBlogPost: (data) => api.post('/admin/blog', data),
  updateBlogPost: (id, data) => api.put(`/admin/blog/${id}`, data),
  deleteBlogPost: (id) => api.delete(`/admin/blog/${id}`),
  
  // Board Members
  getBoardMembers: () => api.get('/admin/board'),
  createBoardMember: (data) => api.post('/admin/board', data),
  updateBoardMember: (id, data) => api.put(`/admin/board/${id}`, data),
  deleteBoardMember: (id) => api.delete(`/admin/board/${id}`),
  
  // Mandates
  getMandates: () => api.get('/admin/mandates'),
  createMandate: (data) => api.post('/admin/mandates', data),
  updateMandate: (id, data) => api.put(`/admin/mandates/${id}`, data),
  deleteMandate: (id) => api.delete(`/admin/mandates/${id}`),
  
  // Museum
  getMuseumItems: () => api.get('/admin/museum'),
  createMuseumItem: (data) => api.post('/admin/museum', data),
  updateMuseumItem: (id, data) => api.put(`/admin/museum/${id}`, data),
  deleteMuseumItem: (id) => api.delete(`/admin/museum/${id}`),
  
  // Gallery
  getGalleryImages: () => api.get('/admin/gallery'),
  createGalleryImage: (data) => api.post('/admin/gallery', data),
  deleteGalleryImage: (id) => api.delete(`/admin/gallery/${id}`),
  
  // Marchas
  getMarchas: () => api.get('/admin/marchas'),
  createMarcha: (data) => api.post('/admin/marchas', data),
  updateMarcha: (id, data) => api.put(`/admin/marchas/${id}`, data),
  deleteMarcha: (id) => api.delete(`/admin/marchas/${id}`),
  
  // Repertoire
  getRepertoire: () => api.get('/admin/repertoire'),
  createRepertoireItem: (data) => api.post('/admin/repertoire', data),
  deleteRepertoireItem: (id) => api.delete(`/admin/repertoire/${id}`),
  
  // Messages
  getMessages: () => api.get('/admin/messages'),
  markMessageRead: (id) => api.put(`/admin/messages/${id}/read`),
  deleteMessage: (id) => api.delete(`/admin/messages/${id}`),
  
  // Site Config
  updateConfig: (key, value) => api.put(`/admin/config/${key}`, { value }),
  
  // Users
  getUsers: () => api.get('/admin/users'),
  addUser: (email) => api.post('/admin/users', null, { params: { email } }),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
};

export default api;
