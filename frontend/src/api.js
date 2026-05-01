import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5001/api',
  headers: { 'Content-Type': 'application/json' },
});

export const getLeads = (params = {}) => api.get('/leads', { params });
export const getStats = () => api.get('/leads/stats');
export const addLead = (data) => api.post('/leads', data);
export const updateStatus = (id, status) => api.patch(`/leads/${id}/status`, { status });
export const deleteLead = (id) => api.delete(`/leads/${id}`);
