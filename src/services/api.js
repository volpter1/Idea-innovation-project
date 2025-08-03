const API_BASE_URL = 'http://localhost:5000/api';

// Get auth token from localStorage
const getAuthToken = () => {
  const user = localStorage.getItem('user');
  if (user) {
    const userData = JSON.parse(user);
    return userData.token;
  }
  return null;
};

// API request helper
const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  register: (userData) => 
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
  
  login: (credentials) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
};

// Ideas API
export const ideasAPI = {
  getAll: () => apiRequest('/ideas'),
  
  getById: (id) => apiRequest(`/ideas/${id}`),
  
  create: (ideaData) =>
    apiRequest('/ideas', {
      method: 'POST',
      body: JSON.stringify(ideaData),
    }),
  
  update: (id, ideaData) =>
    apiRequest(`/ideas/${id}`, {
      method: 'PUT',
      body: JSON.stringify(ideaData),
    }),
  
  delete: (id) =>
    apiRequest(`/ideas/${id}`, {
      method: 'DELETE',
    }),
  
  // Admin endpoints
  getAllForAdmin: () => apiRequest('/ideas/admin/all'),
  
  updateByAdmin: (id, ideaData) =>
    apiRequest(`/ideas/admin/${id}`, {
      method: 'PUT',
      body: JSON.stringify(ideaData),
    }),
  
  deleteByAdmin: (id) =>
    apiRequest(`/ideas/admin/${id}`, {
      method: 'DELETE',
    }),
  
  updateStatus: (id, status) =>
    apiRequest(`/ideas/admin/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
  
  getAdminStats: () => apiRequest('/ideas/admin/stats'),
};

// Categories API
export const categoriesAPI = {
  getAll: () => apiRequest('/categories'),
  
  create: (categoryData) =>
    apiRequest('/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData),
    }),
  
  update: (id, categoryData) =>
    apiRequest(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(categoryData),
    }),
  
  delete: (id) =>
    apiRequest(`/categories/${id}`, {
      method: 'DELETE',
    }),
};