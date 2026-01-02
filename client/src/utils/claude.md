# Utils Best Practices

## Overview
This directory contains utility functions, helpers, and shared code used throughout the React application.

## Best Practices

### 1. Pure Functions
- Write pure functions when possible (no side effects)
- Make functions predictable and testable
- Avoid global state in utility functions
- Return values instead of modifying inputs

### 2. Reusability
- Create functions that can be used in multiple places
- Avoid duplicating code
- Make functions generic but focused
- Export functions that might be reused

### 3. Function Organization
- Group related utilities in files
- Use descriptive file names
- Export functions clearly
- Create index files for clean imports

### 4. Common Utilities

#### Date Utilities
```javascript
// utils/date.js
export const formatDate = (date, format = 'YYYY-MM-DD') => {
  // Date formatting logic
};

export const getRelativeTime = (date) => {
  // Relative time (e.g., "2 hours ago")
};
```

#### String Utilities
```javascript
// utils/string.js
export const truncate = (str, length) => {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
};

export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
```

#### Validation Utilities
```javascript
// utils/validation.js
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPassword = (password) => {
  return password.length >= 8;
};
```

#### Formatting Utilities
```javascript
// utils/format.js
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency
  }).format(amount);
};

export const formatNumber = (number) => {
  return new Intl.NumberFormat().format(number);
};
```

### 5. Constants
- Store constants in separate files
- Use UPPER_SNAKE_CASE for constants
- Group related constants
- Export constants clearly

### 6. Type Safety
- Use TypeScript for type safety (if using TS)
- Define types for utility functions
- Validate inputs
- Handle edge cases

### 7. Performance
- Optimize utility functions
- Use memoization for expensive operations
- Avoid unnecessary computations
- Keep functions efficient

### 8. Testing
- Write unit tests for utility functions
- Test edge cases
- Test with different inputs
- Ensure utilities are well-tested

### 9. Documentation
- Document complex utilities
- Provide usage examples
- Explain parameters and return values
- Note any side effects

### 10. Example Structure
```javascript
// utils/index.js - Barrel export
export * from './date';
export * from './string';
export * from './validation';
export * from './format';

// Usage
import { formatDate, isValidEmail, truncate } from '../utils';
```

### 11. Best Practices Summary
- Keep utilities focused and small
- Make utilities pure when possible
- Export utilities clearly
- Document complex logic
- Write tests for utilities

