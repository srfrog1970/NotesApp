# Routes Best Practices

## Overview
This directory contains Express route definitions that map HTTP requests to controller functions.

## Best Practices

### 1. Route Organization
- Group related routes in separate files
- Use Express Router for modular routing
- Organize by resource (users, products, orders, etc.)
- Keep routes thin - delegate logic to controllers

### 2. Route Structure
- Use RESTful naming conventions:
  - `/api/users` - GET (list), POST (create)
  - `/api/users/:id` - GET (read), PUT (update), DELETE (delete)
- Use nested routes for related resources when appropriate
- Keep route paths consistent and predictable

### 3. Middleware Usage
- Apply authentication middleware to protected routes
- Use validation middleware before controllers
- Apply rate limiting to prevent abuse
- Use error handling middleware (should be last)

### 4. Route Parameters
- Validate route parameters (e.g., ObjectId format)
- Use meaningful parameter names
- Handle optional parameters appropriately
- Sanitize parameters to prevent injection

### 5. Query Parameters
- Document expected query parameters
- Validate and sanitize query parameters
- Use query parameters for filtering, sorting, pagination
- Set reasonable defaults for optional parameters

### 6. Request Body
- Validate request body using middleware (Joi, express-validator)
- Handle different content types (JSON, form-data, etc.)
- Set size limits for request bodies
- Validate nested objects and arrays

### 7. Response Handling
- Return consistent response formats
- Use appropriate HTTP status codes:
  - 200 OK - Successful GET, PUT, PATCH
  - 201 Created - Successful POST
  - 204 No Content - Successful DELETE
  - 400 Bad Request - Validation errors
  - 401 Unauthorized - Authentication required
  - 403 Forbidden - Insufficient permissions
  - 404 Not Found - Resource doesn't exist
  - 500 Internal Server Error - Server errors

### 8. Error Handling
- Use try-catch in async route handlers
- Pass errors to error handling middleware
- Return user-friendly error messages
- Log detailed errors for debugging

### 9. Example Structure
```javascript
const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { validateCreateUser, validateUpdateUser } = require('../middleware/validation');
const userController = require('../controllers/userController');

router.get('/', authenticate, userController.getAllUsers);
router.get('/:id', authenticate, userController.getUserById);
router.post('/', validateCreateUser, userController.createUser);
router.put('/:id', authenticate, validateUpdateUser, userController.updateUser);
router.delete('/:id', authenticate, authorize('admin'), userController.deleteUser);

module.exports = router;
```

### 10. Versioning
- Consider API versioning for future changes
- Use `/api/v1/` prefix for versioned routes
- Document breaking changes between versions

