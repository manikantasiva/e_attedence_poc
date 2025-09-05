# Color Usage Guide

## How to Apply Colors from colorConstants.js

### ❌ What NOT to do:
```css
/* This WON'T work in CSS files */
.nav-label {
    color: COLORS.SECONDARY; /* ❌ JavaScript variables don't work in CSS */
}
```

### ✅ What TO do:

## Method 1: CSS Variables (Recommended for CSS files)

### Step 1: Use CSS Variables in your CSS files
```css
/* In your CSS file (Dashboard.css, etc.) */
.nav-label {
    color: var(--color-text-secondary);
}

.primary-button {
    background-color: var(--color-primary);
    color: var(--color-white);
    border: 1px solid var(--color-primary);
}

.success-card {
    background-color: var(--color-success-light);
    border: 1px solid var(--color-success);
}
```

### Step 2: Import colors.css in your main CSS file
```css
/* In index.css */
@import './styles/colors.css';
```

## Method 2: Inline Styles (For React components)

```javascript
import { COLORS } from '../utils/colorConstants';

const MyComponent = () => {
    const buttonStyle = {
        backgroundColor: COLORS.PRIMARY,
        color: COLORS.WHITE,
        border: `1px solid ${COLORS.PRIMARY}`,
    };

    return <button style={buttonStyle}>Click me</button>;
};
```

## Method 3: Dynamic Colors

```javascript
import { getStatusColor } from '../utils/colorConstants';

const EmployeeCard = ({ employee }) => {
    const cardStyle = {
        border: `2px solid ${getStatusColor(employee.status)}`,
        backgroundColor: `${getStatusColor(employee.status)}20`, // 20% opacity
    };

    return <div style={cardStyle}>{employee.name}</div>;
};
```

## Available CSS Variables

### Primary Colors
- `--color-primary` - Main green color
- `--color-primary-light` - Light green
- `--color-primary-dark` - Dark green
- `--color-primary-hover` - Hover state

### Status Colors
- `--color-success` - Success green
- `--color-danger` - Danger red
- `--color-warning` - Warning yellow
- `--color-info` - Info blue

### Text Colors
- `--color-text-primary` - Main text color
- `--color-text-secondary` - Secondary text color
- `--color-text-muted` - Muted text color

### Background Colors
- `--color-bg-primary` - Main background
- `--color-bg-secondary` - Secondary background
- `--color-bg-sidebar` - Sidebar background
- `--color-bg-card` - Card background

### Border Colors
- `--color-border-light` - Light border
- `--color-border-medium` - Medium border
- `--color-border-dark` - Dark border

## Quick Examples

### Button Styling
```css
.btn-primary {
    background-color: var(--color-primary);
    color: var(--color-white);
    border: 1px solid var(--color-primary);
}

.btn-primary:hover {
    background-color: var(--color-primary-hover);
}
```

### Card Styling
```css
.card {
    background-color: var(--color-bg-card);
    border: 1px solid var(--color-border-light);
    box-shadow: 0 2px 10px var(--color-shadow-light);
}
```

### Status Badges
```css
.status-active {
    background-color: var(--color-success-light);
    color: var(--color-success-dark);
}

.status-inactive {
    background-color: var(--color-secondary-light);
    color: var(--color-secondary-dark);
}
```

## Summary

1. **For CSS files**: Use CSS variables like `var(--color-primary)`
2. **For React components**: Use JavaScript constants like `COLORS.PRIMARY`
3. **For dynamic colors**: Use utility functions like `getStatusColor()`
4. **Always import**: Make sure to import `colors.css` in your main CSS file

This approach gives you the best of both worlds - consistent colors and flexibility!
