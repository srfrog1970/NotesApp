# Models Best Practices

## Overview
This directory contains Mongoose models that define the structure and validation rules for MongoDB documents.

## Best Practices

### 1. Schema Design
- Define clear, consistent schemas
- Use appropriate data types (String, Number, Date, Boolean, ObjectId, Array, etc.)
- Set required fields using `required: true`
- Define default values where appropriate
- Use enums for fields with limited options

### 2. Validation
- Use built-in validators (min, max, enum, match, etc.)
- Create custom validators for complex validation logic
- Validate email formats, URLs, and other patterns
- Set appropriate min/max lengths for strings
- Validate ObjectId references

### 3. Indexes
- Create indexes on frequently queried fields
- Use compound indexes for multi-field queries
- Create unique indexes for fields that must be unique
- Use sparse indexes for optional unique fields
- Consider text indexes for search functionality

### 4. Relationships
- Use `ref` to establish relationships between models
- Use `populate()` to fetch related documents
- Consider embedding vs referencing:
  - Embed for small, rarely changing data
  - Reference for large, frequently changing data
- Use virtuals for computed properties

### 5. Middleware
- Use pre-save hooks for data transformation
- Use pre-validate hooks for custom validation
- Use post-save hooks for side effects (logging, notifications)
- Use pre-remove hooks for cleanup operations

### 6. Methods and Statics
- Define instance methods for document-specific operations
- Define static methods for model-level operations
- Keep methods focused and reusable
- Use async/await in methods

### 7. Timestamps
- Use `timestamps: true` option for createdAt and updatedAt
- Consider soft deletes using a `deletedAt` field
- Track modification history if needed

### 8. Data Transformation
- Use `toJSON` transform to control what's sent to clients
- Remove sensitive fields (passwords, tokens) from JSON output
- Use virtuals for computed fields
- Transform data in the model, not in controllers

### 9. Example Structure
```javascript
const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 8 },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, {
  timestamps: true,
  toJSON: { virtuals: true, transform: function(doc, ret) {
    delete ret.password;
    return ret;
  }}
});
```

