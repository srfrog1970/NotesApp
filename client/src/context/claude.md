# Context API Best Practices

## Overview
This directory contains React Context providers and related hooks for managing global application state.

## Best Practices

### 1. When to Use Context
- Share state across many components
- Avoid prop drilling
- Manage global application state (theme, auth, user)
- Provide data to deeply nested components
- Don't use for frequently changing values (use state management library)

### 2. Context Structure
- Create separate contexts for different concerns
- Keep contexts focused and specific
- Combine related contexts when appropriate
- Use multiple small contexts over one large context

### 3. Provider Pattern
- Create Provider components
- Wrap app or specific sections with providers
- Provide values through context
- Handle initialization and cleanup

### 4. Custom Hooks
- Create custom hooks for consuming context
- Export hooks alongside context
- Provide error handling for hooks
- Make hooks easy to use

### 5. Performance
- Split contexts to avoid unnecessary re-renders
- Use useMemo for context values
- Memoize provider values
- Consider using multiple contexts instead of one large context

### 6. State Management
- Combine useState with Context
- Use useReducer for complex state
- Handle async operations properly
- Update state immutably

### 7. Error Handling
- Provide error boundaries
- Handle context errors gracefully
- Validate context usage
- Provide fallback values

### 8. Example Structure

#### Auth Context
```javascript
// context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth token
    const token = localStorage.getItem('token');
    if (token) {
      // Validate and fetch user
      fetchUser(token);
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (credentials) => {
    // Login logic
    const response = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    const data = await response.json();
    setUser(data.user);
    localStorage.setItem('token', data.token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

### 9. Best Practices
- Don't overuse Context (use props for local state)
- Split contexts by domain (Auth, Theme, Cart, etc.)
- Provide default values when appropriate
- Use TypeScript for type safety
- Document context purpose and usage

### 10. Testing
- Test providers in isolation
- Mock context values in tests
- Test custom hooks
- Ensure proper error handling

