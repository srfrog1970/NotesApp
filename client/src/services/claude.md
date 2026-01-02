# Services Best Practices

## Overview
This directory contains service modules for API communication, external service integration, and data fetching logic.

## Best Practices

### 1. API Service Structure
- Create a base API client (axios instance or fetch wrapper)
- Organize services by resource/domain
- Keep services focused on data fetching
- Separate API logic from component logic

### 2. HTTP Client Setup
- Configure base URL from environment variables
- Set default headers (Content-Type, Authorization)
- Implement request/response interceptors
- Handle errors consistently
- Set timeout values

### 3. Authentication
- Include auth tokens in requests
- Handle token refresh
- Clear tokens on 401 errors
- Store tokens securely (not in localStorage for sensitive apps)

### 4. Error Handling
- Create custom error classes
- Handle different error types (network, server, validation)
- Provide meaningful error messages
- Transform API errors to user-friendly messages
- Log errors appropriately

### 5. Request/Response Transformation
- Transform request data before sending
- Transform response data after receiving
- Handle different response formats
- Normalize data structures

### 6. Service Organization
- Group related endpoints together
- Use descriptive function names
- Export functions clearly
- Document service functions
- Keep services stateless

### 7. Example Structure

#### Base API Client
```javascript
// services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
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

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

#### Resource Service
```javascript
// services/userService.js
import api from './api';

export const userService = {
  getAllUsers: (params) => api.get('/users', { params }),
  getUserById: (id) => api.get(`/users/${id}`),
  createUser: (userData) => api.post('/users', userData),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout')
};
```

### 8. Type Safety
- Use TypeScript for type safety (if using TS)
- Define interfaces for request/response types
- Type service functions
- Validate data types

### 9. Caching
- Consider implementing request caching
- Use React Query or SWR for automatic caching
- Handle cache invalidation
- Set appropriate cache times

### 10. Testing
- Mock API calls in tests
- Test error handling
- Test request/response transformations
- Use MSW (Mock Service Worker) for API mocking

### 11. Best Practices Summary
- Keep services pure (no side effects beyond API calls)
- Handle all HTTP methods (GET, POST, PUT, DELETE, PATCH)
- Implement proper error handling
- Use async/await consistently
- Document service functions

