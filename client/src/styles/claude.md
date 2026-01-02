# Styles Best Practices

## Overview
This directory contains global styles, theme configurations, and shared styling utilities.

## Best Practices

### 1. Styling Approach
Choose one primary approach:
- **CSS Modules**: Scoped styles per component
- **Styled Components**: CSS-in-JS with component-based styling
- **Tailwind CSS**: Utility-first CSS framework
- **Sass/SCSS**: Preprocessor with variables and mixins
- **Plain CSS**: Traditional stylesheets

### 2. Global Styles
- Create a global stylesheet for base styles
- Reset or normalize CSS
- Define CSS variables for theming
- Set base typography
- Define global utility classes

### 3. CSS Variables
- Use CSS custom properties for theming
- Define color palette
- Set spacing scale
- Define typography scale
- Support light/dark themes

### 4. Component Styles
- Co-locate styles with components when possible
- Use scoped styles (CSS Modules, Styled Components)
- Avoid global style conflicts
- Keep styles modular
- Use BEM or similar naming conventions if using CSS

### 5. Responsive Design
- Use mobile-first approach
- Define breakpoints consistently
- Use relative units (rem, em, %)
- Test on multiple screen sizes
- Use CSS Grid and Flexbox

### 6. Theme Management
- Create theme configuration
- Support multiple themes
- Use Context API for theme switching
- Store theme preference
- Provide theme variables

### 7. Performance
- Minimize CSS bundle size
- Remove unused styles
- Use CSS purging
- Optimize critical CSS
- Lazy load non-critical styles

### 8. Organization
- Organize styles by feature or type
- Keep global styles separate
- Group related styles
- Use consistent naming
- Document complex styles

### 9. Example Structure

#### CSS Variables
```css
/* styles/variables.css */
:root {
  --color-primary: #007bff;
  --color-secondary: #6c757d;
  --spacing-unit: 8px;
  --font-size-base: 16px;
  --border-radius: 4px;
}

[data-theme="dark"] {
  --color-primary: #0d6efd;
  --color-background: #212529;
  --color-text: #ffffff;
}
```

#### Global Styles
```css
/* styles/global.css */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  line-height: 1.6;
  color: var(--color-text);
  background-color: var(--color-background);
}
```

### 10. Best Practices Summary
- Use consistent styling approach
- Keep styles maintainable
- Support theming
- Make responsive
- Optimize performance
- Follow accessibility guidelines

