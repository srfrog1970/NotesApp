# Components Best Practices

## Overview
This directory contains reusable React components used throughout the application.

## Best Practices

### 1. Component Structure
- One component per file
- Use PascalCase for component names
- Match file name to component name
- Export components as default or named exports consistently

### 2. Component Types
- **Presentational Components**: Focus on UI, receive data via props
- **Container Components**: Handle logic, state, and data fetching
- **Layout Components**: Structure page layout
- **UI Components**: Reusable UI elements (Button, Input, Card, etc.)

### 3. Props
- Use PropTypes or TypeScript for prop validation
- Destructure props in function parameters
- Provide default props when appropriate
- Document props with JSDoc comments
- Keep props interface minimal and focused

### 4. State Management
- Use useState for local component state
- Lift state up when multiple components need it
- Use Context for deeply nested state sharing
- Consider custom hooks for complex state logic
- Avoid unnecessary state

### 5. Lifecycle & Effects
- Use useEffect for side effects
- Clean up effects (return cleanup function)
- Specify dependencies correctly
- Avoid infinite loops
- Use useLayoutEffect for DOM measurements

### 6. Performance Optimization
- Use React.memo() for expensive components
- Use useMemo() for expensive calculations
- Use useCallback() for stable function references
- Avoid creating objects/functions in render
- Implement proper key props for lists

### 7. Event Handling
- Use arrow functions or bind in constructors
- Pass event handlers as props
- Prevent default behavior when needed
- Stop propagation when appropriate
- Handle async operations in event handlers

### 8. Conditional Rendering
- Use ternary operators for simple conditions
- Use && operator for conditional rendering
- Extract complex conditions to variables
- Use early returns for cleaner code
- Consider render props or children for flexibility

### 9. Composition
- Use children prop for composition
- Create compound components when needed
- Use render props for shared logic
- Prefer composition over inheritance
- Build complex UIs from simple components

### 10. Accessibility
- Use semantic HTML elements
- Add ARIA labels when needed
- Ensure keyboard navigation
- Maintain proper focus management
- Test with screen readers

### 11. Styling
- Use consistent styling approach
- Make components responsive
- Support theming if needed
- Use CSS Modules or Styled Components to avoid conflicts
- Keep styles co-located with components

### 12. Example Structure
```javascript
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './Button.css';

const Button = ({ 
  label, 
  onClick, 
  variant = 'primary', 
  disabled = false,
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    // Side effects if needed
    return () => {
      // Cleanup
    };
  }, []);

  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={isPressed}
      {...props}
    >
      {label}
    </button>
  );
};

Button.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
  disabled: PropTypes.bool
};

export default Button;
```

### 13. Testing
- Write tests for component behavior
- Test user interactions
- Test edge cases and error states
- Use React Testing Library
- Keep tests maintainable

