import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const OMDB_API_KEY = '62f29dd3';
const OMDB_BASE_URL = 'https://www.omdbapi.com';

// Create axios instance for backend API
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (userData) => api.post('/auth/login', userData),
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};

// OMDb API
export const omdbAPI = {
  searchMovies: async (searchTerm) => {
    try {
      const response = await axios.get(`${OMDB_BASE_URL}/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(searchTerm)}`);
      return response.data;
    } catch (error) {
      console.error('OMDb search error:', error);
      throw error;
    }
  },
  
  getMovieDetails: async (imdbID) => {
    try {
      const response = await axios.get(`${OMDB_BASE_URL}/?apikey=${OMDB_API_KEY}&i=${imdbID}`);
      return response.data;
    } catch (error) {
      console.error('OMDb details error:', error);
      throw error;
    }
  },
};

export default api;
