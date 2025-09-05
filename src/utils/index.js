// Utility exports for E-Attendance App
// This file provides easy access to all utility functions and constants

// Color Constants
export {
    COLORS,
    PRIMARY_COLORS,
    STATUS_COLORS,
    NEUTRAL_COLORS,
    CHART_COLORS,
    getColorWithOpacity,
    getStatusColor,
    getPriorityColor,
} from './colorConstants';

// String Constants
export {
    API_BASE_URL,
    CURRENT_API_BASE,
    API_ENDPOINTS,
    HTTP_METHODS,
    HTTP_STATUS,
    RESPONSE_MESSAGES,
    VALIDATION_MESSAGES,
    UI_TEXT,
    DATE_FORMATS,
    FILE_TYPES,
    FILE_SIZE_LIMITS,
    PAGINATION,
    STORAGE_KEYS,
    AUTH_ENDPOINTS,
    EMPLOYEE_ENDPOINTS,
    ATTENDANCE_ENDPOINTS,
    PAYROLL_ENDPOINTS,
    DASHBOARD_ENDPOINTS,
} from './stringConstants';

// Re-export everything as default for convenience
export { default as COLORS } from './colorConstants';
export { default as STRING_CONSTANTS } from './stringConstants';
