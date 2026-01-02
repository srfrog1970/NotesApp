# Controllers Best Practices

## Overview
This directory contains controller functions that handle business logic and coordinate between routes, models, and services.

## Best Practices

### 1. Single Responsibility
- Each controller function should handle one specific task
- Keep controllers focused on request/response handling
- Delegate complex business logic to services
- Controllers should be thin - orchestrate, don't implement

### 2. Async/Await
- Always use async/await for asynchronous operations
- Handle errors with try-catch blocks
- Use Promise.all() for parallel operations
- Avoid callback hell

### 3. Error Handling
- Catch and handle errors appropriately
- Return meaningful error messages
- Use appropriate HTTP status codes
- Log errors for debugging
- Don't expose sensitive error details

### 4. Response Format
- Return consistent response structures
- Use standard HTTP status codes
- Include relevant data in responses
- Use pagination for list endpoints
- Include metadata when helpful (count, total, etc.)

### 5. Input Validation
- Validate input before processing
- Sanitize user inputs
- Check for required fields
- Validate data types and formats
- Handle edge cases

### 6. Database Operations
- Use models to interact with the database
- Handle database errors gracefully
- Use transactions for multi-step operations
- Implement proper error handling for database failures
- Use lean() for read-only queries when appropriate

### 7. Authentication & Authorization
- Check authentication status
- Verify user permissions
- Validate ownership of resources
- Handle unauthorized access appropriately

### 8. Code Organization
- Group related controller functions in the same file
- Use descriptive function names
- Keep functions small and focused
- Extract reusable logic into helper functions
- Document complex logic

### 9. Performance
- Use database indexes effectively
- Implement pagination for large datasets
- Use select() to limit returned fields
- Consider caching for expensive operations
- Optimize database queries

### 10. Example Structure
```javascript
const User = require('../models/User');
const { AppError } = require('../utils/errors');

exports.getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const users = await User.find()
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-password');
    
    res.status(200).json({
      success: true,
      data: users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return next(new AppError('User not found', 404));
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};
```

