# Utils - Color and String Constants

This folder contains utility files for consistent color schemes and string constants throughout the E-Attendance application.

## Files Overview

- **`colorConstants.js`** - Color constants and utility functions
- **`stringConstants.js`** - API endpoints, UI text, and other string constants
- **`index.js`** - Main export file for easy imports
- **`usageExamples.js`** - Examples showing how to use the constants
- **`README.md`** - This documentation file

## Quick Start

### Import Constants

```javascript
// Import everything
import { COLORS, API_ENDPOINTS, UI_TEXT } from '../utils';

// Import specific constants
import { PRIMARY_COLORS, AUTH_ENDPOINTS } from '../utils';

// Import individual files
import { COLORS } from '../utils/colorConstants';
import { API_ENDPOINTS } from '../utils/stringConstants';
```

## Color Constants Usage

### Basic Usage

```javascript
import { COLORS } from '../utils';

// Inline styles
const buttonStyle = {
  backgroundColor: COLORS.PRIMARY,
  color: COLORS.WHITE,
  border: `1px solid ${COLORS.PRIMARY}`,
};

// CSS classes (for styled-components)
const StyledButton = styled.button`
  background-color: ${COLORS.PRIMARY};
  color: ${COLORS.WHITE};
  border: 1px solid ${COLORS.PRIMARY};
  
  &:hover {
    background-color: ${COLORS.PRIMARY_HOVER};
  }
`;
```

### Status Colors

```javascript
import { getStatusColor } from '../utils';

// Dynamic status colors
const statusColor = getStatusColor('active'); // Returns: '#28a745'
const badgeStyle = {
  backgroundColor: getStatusColor(employee.status),
  color: COLORS.WHITE,
};
```

### Color Groups

```javascript
import { PRIMARY_COLORS, STATUS_COLORS, CHART_COLORS } from '../utils';

// Use specific color groups
const primaryButton = {
  backgroundColor: PRIMARY_COLORS.PRIMARY,
  color: PRIMARY_COLORS.PRIMARY_LIGHT,
};

const successAlert = {
  backgroundColor: STATUS_COLORS.SUCCESS,
  color: STATUS_COLORS.SUCCESS_LIGHT,
};
```

## String Constants Usage

### API Endpoints

```javascript
import { API_ENDPOINTS, HTTP_METHODS } from '../utils';

// API calls
const loginUser = async (credentials) => {
  const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
    method: HTTP_METHODS.POST,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  return response.json();
};

const getEmployee = async (employeeId) => {
  const response = await fetch(API_ENDPOINTS.EMPLOYEES.GET_BY_ID(employeeId), {
    method: HTTP_METHODS.GET,
    headers: { 'Authorization': `Bearer ${token}` },
  });
  return response.json();
};
```

### UI Text

```javascript
import { UI_TEXT } from '../utils';

// Button text
<Button>{UI_TEXT.ACTIONS.SAVE}</Button>
<Button>{UI_TEXT.ACTIONS.CANCEL}</Button>

// Page titles
<h1>{UI_TEXT.PAGES.DASHBOARD}</h1>
<h1>{UI_TEXT.PAGES.EMPLOYEES}</h1>

// Form labels
<Form.Label>{UI_TEXT.FORM_LABELS.EMAIL}</Form.Label>
<Form.Label>{UI_TEXT.FORM_LABELS.PASSWORD}</Form.Label>

// Placeholders
<Form.Control placeholder={UI_TEXT.PLACEHOLDERS.SEARCH} />
<Form.Control placeholder={UI_TEXT.PLACEHOLDERS.ENTER_EMAIL} />
```

### Validation Messages

```javascript
import { VALIDATION_MESSAGES } from '../utils';

const validateEmail = (email) => {
  if (!email) return VALIDATION_MESSAGES.REQUIRED;
  if (!emailRegex.test(email)) return VALIDATION_MESSAGES.EMAIL_INVALID;
  return null;
};

const validatePassword = (password) => {
  if (!password) return VALIDATION_MESSAGES.REQUIRED;
  if (password.length < 8) return VALIDATION_MESSAGES.PASSWORD_MIN_LENGTH;
  return null;
};
```

## Color Palette

### Primary Colors
- **Primary**: `#28a745` (Green)
- **Primary Light**: `#d4edda` (Light Green)
- **Primary Dark**: `#155724` (Dark Green)

### Status Colors
- **Success**: `#28a745` (Green)
- **Danger**: `#dc3545` (Red)
- **Warning**: `#ffc107` (Yellow)
- **Info**: `#17a2b8` (Blue)

### Neutral Colors
- **White**: `#ffffff`
- **Gray 100**: `#f8f9fa`
- **Gray 200**: `#e9ecef`
- **Gray 600**: `#6c757d`
- **Gray 900**: `#212529`

## API Endpoints Structure

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Refresh token

### Employees
- `GET /employees` - Get employees list
- `POST /employees` - Create employee
- `GET /employees/:id` - Get employee by ID
- `PUT /employees/:id` - Update employee
- `DELETE /employees/:id` - Delete employee

### Attendance
- `GET /attendance` - Get attendance list
- `POST /attendance/check-in` - Check in
- `POST /attendance/check-out` - Check out
- `GET /attendance/reports` - Get reports

## Best Practices

### 1. Use Constants Instead of Hardcoded Values

```javascript
// ❌ Bad
const buttonStyle = {
  backgroundColor: '#28a745',
  color: '#ffffff',
};

// ✅ Good
const buttonStyle = {
  backgroundColor: COLORS.PRIMARY,
  color: COLORS.WHITE,
};
```

### 2. Use Dynamic Status Colors

```javascript
// ❌ Bad
const getStatusColor = (status) => {
  if (status === 'active') return '#28a745';
  if (status === 'inactive') return '#6c757d';
  // ...
};

// ✅ Good
import { getStatusColor } from '../utils';
const statusColor = getStatusColor(employee.status);
```

### 3. Use API Endpoints Constants

```javascript
// ❌ Bad
const response = await fetch('/api/employees/123');

// ✅ Good
const response = await fetch(API_ENDPOINTS.EMPLOYEES.GET_BY_ID(123));
```

### 4. Use UI Text Constants

```javascript
// ❌ Bad
<Button>Save</Button>
<Button>Cancel</Button>

// ✅ Good
<Button>{UI_TEXT.ACTIONS.SAVE}</Button>
<Button>{UI_TEXT.ACTIONS.CANCEL}</Button>
```

## Environment Configuration

### API Base URL

```javascript
// In stringConstants.js, change this based on your environment
export const CURRENT_API_BASE = API_BASE_URL.LOCAL; // For development
// export const CURRENT_API_BASE = API_BASE_URL.PRODUCTION; // For production
```

### Adding New Constants

1. **For Colors**: Add to `colorConstants.js`
2. **For API Endpoints**: Add to `API_ENDPOINTS` object in `stringConstants.js`
3. **For UI Text**: Add to `UI_TEXT` object in `stringConstants.js`
4. **Export**: Make sure to export from `index.js`

## Examples

See `usageExamples.js` for comprehensive examples of how to use these constants in real-world scenarios.

## Contributing

When adding new constants:

1. Follow the existing naming conventions
2. Add appropriate comments
3. Update this README if needed
4. Add examples to `usageExamples.js`
5. Export from `index.js`
