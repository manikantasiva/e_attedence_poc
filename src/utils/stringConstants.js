// String Constants for E-Attendance App
// Use these constants throughout the application for consistent text and API endpoints

// API Base URLs
export const API_BASE_URL = {
    LOCAL: 'http://localhost:3000/api',
    DEVELOPMENT: 'https://dev-api.eattendance.com/api',
    STAGING: 'https://staging-api.eattendance.com/api',
    PRODUCTION: 'https://api.eattendance.com/api',
};

// Current API Base URL (change this based on environment)
export const CURRENT_API_BASE = API_BASE_URL.LOCAL;

// API Endpoints
export const API_ENDPOINTS = {
    // Authentication
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
     
    },

    // User Management
    USERS: {
        BASE: '/users',
        PROFILE: '/users/profile',
        UPDATE_PROFILE: '/users/profile',
        UPLOAD_AVATAR: '/users/avatar',
        CHANGE_PASSWORD: '/users/change-password',
        GET_BY_ID: (id) => `/users/${id}`,
        UPDATE_BY_ID: (id) => `/users/${id}`,
        DELETE_BY_ID: (id) => `/users/${id}`,
    },

    // Employee Management
    EMPLOYEES: {
        BASE: '/employees',
        LIST: '/employees',
        CREATE: '/employees',
        GET_BY_ID: (id) => `/employees/${id}`,
        UPDATE_BY_ID: (id) => `/employees/${id}`,
        DELETE_BY_ID: (id) => `/employees/${id}`,
        SEARCH: '/employees/search',
        FILTER: '/employees/filter',
        EXPORT: '/employees/export',
        IMPORT: '/employees/import',
        BULK_DELETE: '/employees/bulk-delete',
        GET_DEPARTMENTS: '/employees/departments',
        GET_ROLES: '/employees/roles',
    },

  
};

// HTTP Methods
export const HTTP_METHODS = {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    PATCH: 'PATCH',
    DELETE: 'DELETE',
};

// HTTP Status Codes
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    INTERNAL_SERVER_ERROR: 500,
};

// Response Messages
export const RESPONSE_MESSAGES = {
    SUCCESS: {
        LOGIN: 'Login successful',
        LOGOUT: 'Logout successful',
        REGISTER: 'Registration successful',
        CREATED: 'Created successfully',
        UPDATED: 'Updated successfully',
        DELETED: 'Deleted successfully',
        UPLOADED: 'File uploaded successfully',
        EXPORTED: 'Data exported successfully',
        IMPORTED: 'Data imported successfully',
    },
    ERROR: {
        INVALID_CREDENTIALS: 'Invalid email or password',
        UNAUTHORIZED: 'Unauthorized access',
        FORBIDDEN: 'Access forbidden',
        NOT_FOUND: 'Resource not found',
        VALIDATION_ERROR: 'Validation error',
        SERVER_ERROR: 'Internal server error',
        NETWORK_ERROR: 'Network error',
        FILE_TOO_LARGE: 'File size too large',
        INVALID_FILE_TYPE: 'Invalid file type',
        DUPLICATE_ENTRY: 'Duplicate entry found',
    },
};

// Form Validation Messages
export const VALIDATION_MESSAGES = {
    REQUIRED: 'This field is required',
    EMAIL_INVALID: 'Please enter a valid email address',
    PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters',
    PASSWORD_MISMATCH: 'Passwords do not match',
    PHONE_INVALID: 'Please enter a valid phone number',
    DATE_INVALID: 'Please enter a valid date',
    NUMBER_INVALID: 'Please enter a valid number',
    URL_INVALID: 'Please enter a valid URL',
    FILE_SIZE_EXCEEDED: 'File size exceeds maximum limit',
    FILE_TYPE_INVALID: 'Invalid file type',
};

// UI Text Constants
export const UI_TEXT = {
    // Common Actions
    ACTIONS: {
        SAVE: 'Save',
        CANCEL: 'Cancel',
        DELETE: 'Delete',
        EDIT: 'Edit',
        VIEW: 'View',
        ADD: 'Add',
        CREATE: 'Create',
        UPDATE: 'Update',
        SUBMIT: 'Submit',
        RESET: 'Reset',
        SEARCH: 'Search',
        FILTER: 'Filter',
        EXPORT: 'Export',
        IMPORT: 'Import',
        DOWNLOAD: 'Download',
        UPLOAD: 'Upload',
        REFRESH: 'Refresh',
        BACK: 'Back',
        NEXT: 'Next',
        PREVIOUS: 'Previous',
        CONFIRM: 'Confirm',
        YES: 'Yes',
        NO: 'No',
        OK: 'OK',
        CLOSE: 'Close',
    },

    // Page Titles
    PAGES: {
        DASHBOARD: 'Dashboard',
        EMPLOYEES: 'Employees',
        ATTENDANCE: 'Attendance',
        PAYROLL: 'Payroll',
        JOBS: 'Jobs',
        CANDIDATES: 'Candidates',
        CALENDAR: 'Calendar',
        REPORTS: 'Reports',
        SETTINGS: 'Settings',
        PROFILE: 'Profile',
        LOGIN: 'Login',
        REGISTER: 'Register',
    },

    // Status Labels
    STATUS: {
        ACTIVE: 'Active',
        INACTIVE: 'Inactive',
        ON_LEAVE: 'On Leave',
        TERMINATED: 'Terminated',
        PENDING: 'Pending',
        APPROVED: 'Approved',
        REJECTED: 'Rejected',
        COMPLETED: 'Completed',
        IN_PROGRESS: 'In Progress',
        CANCELLED: 'Cancelled',
    },

    // Priority Labels
    PRIORITY: {
        HIGH: 'High',
        MEDIUM: 'Medium',
        LOW: 'Low',
    },

    // Attendance Status
    ATTENDANCE_STATUS: {
        PRESENT: 'Present',
        ABSENT: 'Absent',
        LATE: 'Late',
        HALF_DAY: 'Half Day',
        ON_LEAVE: 'On Leave',
    },

    // Table Headers
    TABLE_HEADERS: {
        ID: 'ID',
        NAME: 'Name',
        EMAIL: 'Email',
        PHONE: 'Phone',
        DEPARTMENT: 'Department',
        ROLE: 'Role',
        STATUS: 'Status',
        JOIN_DATE: 'Join Date',
        ACTIONS: 'Actions',
        DATE: 'Date',
        CHECK_IN: 'Check In',
        CHECK_OUT: 'Check Out',
        HOURS: 'Hours',
        SALARY: 'Salary',
        POSITION: 'Position',
        LOCATION: 'Location',
        TYPE: 'Type',
        PRIORITY: 'Priority',
    },

    
    // Messages
    MESSAGES: {
        NO_DATA_FOUND: 'No data found',
        LOADING: 'Loading...',
        SAVING: 'Saving...',
        DELETING: 'Deleting...',
        UPLOADING: 'Uploading...',
        PROCESSING: 'Processing...',
        SUCCESS: 'Success!',
        ERROR: 'Error!',
        WARNING: 'Warning!',
        INFO: 'Info',
        CONFIRM_DELETE: 'Are you sure you want to delete this item?',
        CONFIRM_LOGOUT: 'Are you sure you want to logout?',
        CHANGES_NOT_SAVED: 'You have unsaved changes. Are you sure you want to leave?',
        FILE_UPLOAD_SUCCESS: 'File uploaded successfully',
        FILE_UPLOAD_ERROR: 'File upload failed',
        DATA_EXPORTED: 'Data exported successfully',
        DATA_IMPORTED: 'Data imported successfully',
    },
};

// Date Formats
export const DATE_FORMATS = {
    DISPLAY: 'MMM DD, YYYY',
    DISPLAY_WITH_TIME: 'MMM DD, YYYY HH:mm',
    API: 'YYYY-MM-DD',
    API_WITH_TIME: 'YYYY-MM-DD HH:mm:ss',
    SHORT: 'MM/DD/YYYY',
    LONG: 'MMMM DD, YYYY',
    TIME_ONLY: 'HH:mm',
    DATE_TIME: 'DD/MM/YYYY HH:mm',
};


export default {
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
};
