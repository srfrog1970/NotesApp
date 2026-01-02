# Utils Best Practices

## Overview
This directory contains utility functions, helpers, and shared code used throughout the server application.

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

### 3. Error Handling
- Create custom error classes
- Provide meaningful error messages
- Include error codes when helpful
- Make errors easy to catch and handle

### 4. Validation Utilities
- Create reusable validation functions
- Validate common patterns (email, phone, URL)
- Validate MongoDB ObjectIds
- Create validation helpers for common cases

### 5. Date/Time Utilities
- Use consistent date formatting
- Handle timezones properly
- Create helpers for common date operations
- Use libraries like `date-fns` or `moment` if needed

### 6. String Utilities
- Create string manipulation helpers
- Sanitize and escape strings
- Format strings consistently
- Handle encoding/decoding

### 7. File Utilities
- Handle file operations (upload, delete, read)
- Validate file types and sizes
- Generate unique filenames
- Handle file paths consistently

### 8. Response Utilities
- Create standardized response formatters
- Handle pagination helpers
- Format error responses consistently
- Create success response helpers

### 9. Security Utilities
- Hash passwords (use bcrypt)
- Generate secure tokens
- Validate and sanitize inputs
- Create encryption/decryption helpers

### 10. Code Organization
- Group related utilities in files
- Use descriptive function names
- Export functions clearly
- Document complex utilities
- Keep utilities focused and small

### 11. Example Structure
```javascript
// utils/errors.js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

// utils/validation.js
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const isValidObjectId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

// utils/response.js
const sendSuccess = (res, data, statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    data
  });
};

const sendError = (res, message, statusCode = 400) => {
  res.status(statusCode).json({
    success: false,
    error: message
  });
};
```

### 12. Testing
- Write unit tests for utility functions
- Test edge cases
- Ensure utilities are well-tested since they're reused
- Mock external dependencies in tests

