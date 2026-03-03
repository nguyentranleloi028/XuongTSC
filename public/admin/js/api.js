// API Base URL
const API_BASE_URL = '/api';

// Get token from localStorage
const getToken = () => {
  return localStorage.getItem('admin_token');
};

// Set token to localStorage
const setToken = (token) => {
  localStorage.setItem('admin_token', token);
};

// Remove token from localStorage
const removeToken = () => {
  localStorage.removeItem('admin_token');
};

// Get user info from localStorage
const getUser = () => {
  const userStr = localStorage.getItem('admin_user');
  return userStr ? JSON.parse(userStr) : null;
};

// Set user info to localStorage
const setUser = (user) => {
  localStorage.setItem('admin_user', JSON.stringify(user));
};

// Remove user info from localStorage
const removeUser = () => {
  localStorage.removeItem('admin_user');
};

// API Request helper
const apiRequest = async (url, options = {}) => {
  const token = getToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Có lỗi xảy ra');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// Auth API
const authAPI = {
  login: async (email, password) => {
    return await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },
  getProfile: async () => {
    return await apiRequest('/auth/profile');
  }
};

// Categories API
const categoriesAPI = {
  getAll: async () => {
    return await apiRequest('/categories');
  },
  getById: async (id) => {
    return await apiRequest(`/categories/${id}`);
  },
  create: async (data) => {
    return await apiRequest('/categories', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  update: async (id, data) => {
    return await apiRequest(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  delete: async (id) => {
    return await apiRequest(`/categories/${id}`, {
      method: 'DELETE'
    });
  }
};

// Products API
const productsAPI = {
  getAll: async () => {
    return await apiRequest('/products');
  },
  getById: async (id) => {
    return await apiRequest(`/products/${id}`);
  },
  create: async (data) => {
    return await apiRequest('/products', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  update: async (id, data) => {
    return await apiRequest(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  delete: async (id) => {
    return await apiRequest(`/products/${id}`, {
      method: 'DELETE'
    });
  }
};

// Sliders API
const slidersAPI = {
  getAll: async () => {
    return await apiRequest('/sliders');
  },
  getById: async (id) => {
    return await apiRequest(`/sliders/${id}`);
  },
  create: async (data) => {
    return await apiRequest('/sliders', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  update: async (id, data) => {
    return await apiRequest(`/sliders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  delete: async (id) => {
    return await apiRequest(`/sliders/${id}`, {
      method: 'DELETE'
    });
  }
};

// Upload API
const uploadAPI = {
  uploadMultiple: async (files) => {
    const token = getToken();
    const formData = new FormData();
    
    for (let i = 0; i < files.length; i++) {
      formData.append('images', files[i]);
    }
    
    const response = await fetch(`${API_BASE_URL}/upload/multiple`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Có lỗi xảy ra khi upload');
    }
    
    return data;
  },
  
  uploadSingle: async (file) => {
    const token = getToken();
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await fetch(`${API_BASE_URL}/upload/single`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Có lỗi xảy ra khi upload');
    }
    
    return data;
  }
};

