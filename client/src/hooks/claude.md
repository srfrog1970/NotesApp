# Custom Hooks Best Practices

## Overview
This directory contains custom React hooks that encapsulate reusable logic and state management.

## Best Practices

### 1. Naming Convention
- Always start with "use" prefix (useAuth, useFetch, useLocalStorage)
- Use descriptive names that indicate purpose
- Follow camelCase naming
- Match hook name to file name

### 2. Single Responsibility
- Each hook should have one clear purpose
- Keep hooks focused and small
- Extract complex logic into separate hooks
- Compose hooks to build more complex behavior

### 3. Return Values
- Return objects for multiple values (more flexible)
- Return arrays for pairs (like useState pattern)
- Be consistent with return structure
- Document return values

### 4. State Management
- Use useState for local state
- Use useEffect for side effects
- Clean up effects properly
- Handle loading and error states
- Manage dependencies correctly

### 5. Reusability
- Make hooks generic and reusable
- Accept parameters for configuration
- Provide sensible defaults
- Allow customization through options

### 6. Performance
- Use useMemo and useCallback when needed
- Avoid unnecessary re-renders
- Memoize expensive computations
- Optimize dependency arrays

### 7. Error Handling
- Handle errors gracefully
- Provide error state in return value
- Allow error handling customization
- Log errors appropriately

### 8. Testing
- Write tests for custom hooks
- Use @testing-library/react-hooks
- Test different scenarios
- Test edge cases
- Ensure hooks are testable

### 9. Documentation
- Document hook purpose and usage
- Document parameters and return values
- Provide usage examples
- Note any side effects or warnings

### 10. Common Hook Patterns

#### Data Fetching Hook
```javascript
const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url]);

  return { data, loading, error };
};
```

#### Local Storage Hook
```javascript
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
};
```

### 11. Best Practices Summary
- Follow Rules of Hooks (only call at top level)
- Don't call hooks conditionally
- Return consistent structures
- Handle cleanup in useEffect
- Make hooks composable

