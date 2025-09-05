// Usage Examples for Color and String Constants
// This file demonstrates how to use the utility constants in your components

import {
    COLORS,
    getStatusColor,
    getPriorityColor,
    API_ENDPOINTS,
    UI_TEXT,
    VALIDATION_MESSAGES,
    HTTP_METHODS
} from './index';

// ===== COLOR CONSTANTS USAGE EXAMPLES =====

// Example 1: Using colors in inline styles
export const exampleInlineStyles = {
    primaryButton: {
        backgroundColor: COLORS.PRIMARY,
        color: COLORS.WHITE,
        border: `1px solid ${COLORS.PRIMARY}`,
    },
    successCard: {
        backgroundColor: COLORS.SUCCESS_LIGHT,
        border: `1px solid ${COLORS.SUCCESS}`,
        color: COLORS.SUCCESS_DARK,
    },
    dangerAlert: {
        backgroundColor: COLORS.DANGER_LIGHT,
        border: `1px solid ${COLORS.DANGER}`,
        color: COLORS.DANGER_DARK,
    },
};

// Example 2: Using colors in CSS classes (for styled-components or CSS-in-JS)
export const exampleStyledComponents = `
  .primary-button {
    background-color: ${COLORS.PRIMARY};
    color: ${COLORS.WHITE};
    border: 1px solid ${COLORS.PRIMARY};
  }
  
  .success-card {
    background-color: ${COLORS.SUCCESS_LIGHT};
    border: 1px solid ${COLORS.SUCCESS};
    color: ${COLORS.SUCCESS_DARK};
  }
  
  .metric-card {
    background-color: ${COLORS.BG_CARD};
    border: 1px solid ${COLORS.BORDER_LIGHT};
    box-shadow: 0 2px 10px ${COLORS.SHADOW_LIGHT};
  }
`;

// Example 3: Dynamic color based on status
export const getStatusBadgeColor = (status) => {
    const statusColors = {
        active: COLORS.SUCCESS,
        inactive: COLORS.SECONDARY,
        'on leave': COLORS.WARNING,
        terminated: COLORS.DANGER,
    };
    return statusColors[status?.toLowerCase()] || COLORS.SECONDARY;
};

// Example 4: Using color utility functions
export const exampleColorFunctions = {
    // Get status color
    activeEmployeeColor: getStatusColor('active'), // Returns: '#28a745'
    inactiveEmployeeColor: getStatusColor('inactive'), // Returns: '#6c757d'

    // Get priority color
    highPriorityColor: getPriorityColor('high'), // Returns: '#dc3545'
    mediumPriorityColor: getPriorityColor('medium'), // Returns: '#ffc107'
    lowPriorityColor: getPriorityColor('low'), // Returns: '#28a745'
};

// ===== STRING CONSTANTS USAGE EXAMPLES =====

// Example 1: API calls using endpoints
export const exampleApiCalls = {
    // Login API call
    loginUser: async (credentials) => {
        const response = await fetch(`${API_ENDPOINTS.AUTH.LOGIN}`, {
            method: HTTP_METHODS.POST,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });
        return response.json();
    },

    // Get employees list
    getEmployees: async () => {
        const response = await fetch(API_ENDPOINTS.EMPLOYEES.LIST, {
            method: HTTP_METHODS.GET,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
            },
        });
        return response.json();
    },

    // Get specific employee
    getEmployeeById: async (employeeId) => {
        const response = await fetch(API_ENDPOINTS.EMPLOYEES.GET_BY_ID(employeeId), {
            method: HTTP_METHODS.GET,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
            },
        });
        return response.json();
    },

    // Create new employee
    createEmployee: async (employeeData) => {
        const response = await fetch(API_ENDPOINTS.EMPLOYEES.CREATE, {
            method: HTTP_METHODS.POST,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
            },
            body: JSON.stringify(employeeData),
        });
        return response.json();
    },

    // Update employee
    updateEmployee: async (employeeId, employeeData) => {
        const response = await fetch(API_ENDPOINTS.EMPLOYEES.UPDATE_BY_ID(employeeId), {
            method: HTTP_METHODS.PUT,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
            },
            body: JSON.stringify(employeeData),
        });
        return response.json();
    },

    // Delete employee
    deleteEmployee: async (employeeId) => {
        const response = await fetch(API_ENDPOINTS.EMPLOYEES.DELETE_BY_ID(employeeId), {
            method: HTTP_METHODS.DELETE,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
            },
        });
        return response.json();
    },
};

// Example 2: Form validation using validation messages
export const exampleFormValidation = {
    validateEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) return VALIDATION_MESSAGES.REQUIRED;
        if (!emailRegex.test(email)) return VALIDATION_MESSAGES.EMAIL_INVALID;
        return null;
    },

    validatePassword: (password) => {
        if (!password) return VALIDATION_MESSAGES.REQUIRED;
        if (password.length < 8) return VALIDATION_MESSAGES.PASSWORD_MIN_LENGTH;
        return null;
    },

    validateRequired: (value, fieldName) => {
        if (!value || value.trim() === '') {
            return `${fieldName} is required`;
        }
        return null;
    },
};

// Example 3: Using UI text constants in components
export const exampleUIComponents = {
    // Button text
    saveButton: UI_TEXT.ACTIONS.SAVE,
    cancelButton: UI_TEXT.ACTIONS.CANCEL,
    deleteButton: UI_TEXT.ACTIONS.DELETE,

    // Page titles
    dashboardTitle: UI_TEXT.PAGES.DASHBOARD,
    employeesTitle: UI_TEXT.PAGES.EMPLOYEES,

    // Status labels
    activeStatus: UI_TEXT.STATUS.ACTIVE,
    inactiveStatus: UI_TEXT.STATUS.INACTIVE,

    // Form labels
    emailLabel: UI_TEXT.FORM_LABELS.EMAIL,
    passwordLabel: UI_TEXT.FORM_LABELS.PASSWORD,

    // Placeholders
    searchPlaceholder: UI_TEXT.PLACEHOLDERS.SEARCH,
    emailPlaceholder: UI_TEXT.PLACEHOLDERS.ENTER_EMAIL,

    // Messages
    noDataMessage: UI_TEXT.MESSAGES.NO_DATA_FOUND,
    loadingMessage: UI_TEXT.MESSAGES.LOADING,
    confirmDeleteMessage: UI_TEXT.MESSAGES.CONFIRM_DELETE,
};

// Example 4: HTTP status handling
export const exampleHttpStatusHandling = {
    handleResponse: (response) => {
        switch (response.status) {
            case 200:
                return { success: true, message: 'Success' };
            case 201:
                return { success: true, message: 'Created successfully' };
            case 400:
                return { success: false, message: 'Bad request' };
            case 401:
                return { success: false, message: 'Unauthorized' };
            case 404:
                return { success: false, message: 'Not found' };
            case 500:
                return { success: false, message: 'Server error' };
            default:
                return { success: false, message: 'Unknown error' };
        }
    },
};

// Example 5: Local storage usage
export const exampleLocalStorage = {
    setAuthToken: (token) => {
        localStorage.setItem('auth_token', token);
    },

    getAuthToken: () => {
        return localStorage.getItem('auth_token');
    },

    removeAuthToken: () => {
        localStorage.removeItem('auth_token');
    },

    setUserData: (userData) => {
        localStorage.setItem('user_data', JSON.stringify(userData));
    },

    getUserData: () => {
        const userData = localStorage.getItem('user_data');
        return userData ? JSON.parse(userData) : null;
    },
};

// Example 6: Date formatting
export const exampleDateFormatting = {
    formatDisplayDate: (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
        });
    },

    formatApiDate: (date) => {
        return new Date(date).toISOString().split('T')[0];
    },

    formatDateTime: (date) => {
        return new Date(date).toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        });
    },
};

// Example 7: File handling
export const exampleFileHandling = {
    validateFileType: (file, allowedTypes) => {
        return allowedTypes.includes(file.type);
    },

    validateFileSize: (file, maxSize) => {
        return file.size <= maxSize;
    },

    uploadAvatar: async (file) => {
        const formData = new FormData();
        formData.append('avatar', file);

        const response = await fetch(API_ENDPOINTS.UPLOAD.AVATAR, {
            method: HTTP_METHODS.POST,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
            },
            body: formData,
        });

        return response.json();
    },
};

// Example 8: Pagination
export const examplePagination = {
    getPaginationParams: (page, pageSize) => {
        return {
            page: page || 1,
            limit: pageSize || 10,
            offset: ((page || 1) - 1) * (pageSize || 10),
        };
    },

    getPaginationInfo: (totalItems, currentPage, pageSize) => {
        const totalPages = Math.ceil(totalItems / pageSize);
        const startItem = (currentPage - 1) * pageSize + 1;
        const endItem = Math.min(currentPage * pageSize, totalItems);

        return {
            totalItems,
            totalPages,
            currentPage,
            pageSize,
            startItem,
            endItem,
            hasNextPage: currentPage < totalPages,
            hasPreviousPage: currentPage > 1,
        };
    },
};

export default {
    exampleInlineStyles,
    exampleStyledComponents,
    getStatusBadgeColor,
    exampleColorFunctions,
    exampleApiCalls,
    exampleFormValidation,
    exampleUIComponents,
    exampleHttpStatusHandling,
    exampleLocalStorage,
    exampleDateFormatting,
    exampleFileHandling,
    examplePagination,
};
