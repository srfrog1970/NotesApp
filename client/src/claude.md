# Source Directory Best Practices

## Overview
This is the main source directory containing all React application code, components, utilities, and assets.

## Best Practices

### 1. Entry Point
- `index.js` or `index.tsx` should be the main entry point
- Set up React root rendering
- Include global styles and providers
- Configure error boundaries at the top level

### 2. App Component
- `App.js` or `App.tsx` should contain the main app structure
- Set up routing
- Include global providers (Theme, Auth, etc.)
- Handle global error boundaries

### 3. File Organization
- Group related files together
- Use index files for clean imports
- Keep file names consistent (PascalCase for components)
- Co-locate related files (component + styles + tests)

### 4. Import Organization
- Group imports: external libraries, internal modules, relative imports
- Use absolute imports with path aliases
- Avoid deep relative imports (../../../../)
- Use barrel exports (index.js) for clean imports

### 5. Code Splitting
- Use React.lazy() for route-based code splitting
- Split large components into smaller chunks
- Lazy load heavy libraries
- Implement dynamic imports for better performance

### 6. Environment Variables
- Use `REACT_APP_` prefix for environment variables
- Access via `process.env.REACT_APP_*`
- Never commit `.env` files with secrets
- Use different env files for different environments

### 7. Build Configuration
- Configure build tools (Webpack, Vite, etc.)
- Set up path aliases
- Configure environment variables
- Optimize production builds
- Set up source maps for debugging

### 8. Type Safety (if using TypeScript)
- Define types and interfaces
- Use strict mode
- Avoid `any` type
- Create shared type definitions
- Use type inference when possible

### 9. Performance
- Minimize bundle size
- Use production builds
- Implement code splitting
- Optimize images and assets
- Use React DevTools Profiler

### 10. Development Tools
- Set up hot module replacement
- Configure development server
- Use React DevTools
- Set up debugging tools
- Configure source maps

