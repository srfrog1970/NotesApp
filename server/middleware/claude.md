# Middleware Best Practices

## Overview
This directory contains Express middleware functions that handle cross-cutting concerns like authentication, validation, error handling, and logging.

## Best Practices

### 1. Middleware Order
- Order matters in Express middleware
- Place error handling middleware last
- Apply authentication middleware before protected routes
- Use `next()` to pass control to the next middleware

### 2. Authentication Middleware
- Verify JWT tokens
- Attach user information to `req.user`
- Handle expired or invalid tokens
- Support token refresh mechanisms
- Clear sensitive data from responses

### 3. Authorization Middleware
- Check user roles and permissions
- Validate resource ownership
- Implement role-based access control (RBAC)
- Return 403 Forbidden for unauthorized access
- Log authorization failures

### 4. Validation Middleware
- Validate request body, params, and query
- Use libraries like Joi or express-validator
- Return detailed validation errors
- Sanitize inputs to prevent injection attacks
- Validate ObjectId formats

### 5. Error Handling Middleware
- Should be the last middleware
- Accept (err, req, res, next) parameters
- Log errors appropriately
- Return user-friendly error messages
- Don't expose sensitive error details in production

### 6. Logging Middleware
- Log requests (method, URL, IP, timestamp)
- Log responses (status code, response time)
- Use structured logging (winston, pino)
- Don't log sensitive information (passwords, tokens)
- Implement log levels (error, warn, info, debug)

### 7. CORS Middleware
- Configure CORS properly
- Whitelist allowed origins
- Set appropriate headers
- Handle preflight requests
- Use environment variables for origins

### 8. Rate Limiting
- Implement rate limiting to prevent abuse
- Use different limits for different endpoints
- Store rate limit data (Redis recommended)
- Return appropriate headers (X-RateLimit-*)
- Handle rate limit exceeded gracefully

### 9. Request Parsing
- Use `express.json()` for JSON bodies
- Use `express.urlencoded()` for form data
- Set appropriate size limits
- Handle parsing errors
- Support multipart/form-data for file uploads

### 10. Security Middleware
- Use Helmet for security headers
- Implement CSRF protection
- Validate content types
- Sanitize user inputs
- Set secure cookie options

### 11. Example Structure
```javascript
// Authentication middleware
const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Error handling middleware
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    error: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : err.message
  });
};
```

