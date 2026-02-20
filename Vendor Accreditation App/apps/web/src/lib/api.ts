import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

export const vendorsAPI = {
  getAll: (status?: string, skip = 0, take = 10) =>
    apiClient.get('/vendors', { params: { status, skip, take } }),
  getOne: (id: string) => apiClient.get(`/vendors/${id}`),
  create: (data: any) => apiClient.post('/vendors', data),
  update: (id: string, data: any) => apiClient.patch(`/vendors/${id}`, data),
  updateStatus: (id: string, status: string, remarks?: string) =>
    apiClient.patch(`/vendors/${id}/status`, { status, remarks }),
  delete: (id: string) => apiClient.delete(`/vendors/${id}`),
  getStats: () => apiClient.get('/vendors/stats'),
};

export const assessmentsAPI = {
  getByVendor: (vendorId: string) =>
    apiClient.get(`/assessments/vendor/${vendorId}`),
  getOne: (id: string) => apiClient.get(`/assessments/${id}`),
  create: (vendorId: string, data: any) =>
    apiClient.post(`/assessments/vendor/${vendorId}`, data),
  updateScores: (id: string, scores: any[]) =>
    apiClient.patch(`/assessments/${id}/scores`, scores),
  submit: (id: string) =>
    apiClient.patch(`/assessments/${id}/submit`),
  approve: (id: string, decision: string, remarks?: string) =>
    apiClient.patch(`/assessments/${id}/approve`, { decision, remarks }),
};

export const certificationsAPI = {
  getByVendor: (vendorId: string) =>
    apiClient.get(`/certifications/vendor/${vendorId}`),
  getOne: (id: string) => apiClient.get(`/certifications/${id}`),
  create: (vendorId: string, data: any) =>
    apiClient.post(`/certifications/vendor/${vendorId}`, data),
  update: (id: string, data: any) =>
    apiClient.patch(`/certifications/${id}`, data),
  delete: (id: string) => apiClient.delete(`/certifications/${id}`),
};

export const documentsAPI = {
  upload: (data: any) => apiClient.post('/documents/upload', data),
  getByVendor: (vendorId: string) =>
    apiClient.get(`/documents/vendor/${vendorId}`),
  getByCertification: (certificationId: string) =>
    apiClient.get(`/documents/certification/${certificationId}`),
  getByAssessment: (assessmentId: string) =>
    apiClient.get(`/documents/assessment/${assessmentId}`),
  delete: (id: string) => apiClient.delete(`/documents/${id}`),
};

export const authAPI = {
  register: (email: string, password: string, name: string) =>
    apiClient.post('/auth/register', { email, password, name }),
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
  getProfile: () => apiClient.get('/auth/profile'),
};

export default apiClient;
