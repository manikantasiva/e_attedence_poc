// Color Constants for E-Attendance App
// Use these constants throughout the application for consistent theming

export const COLORS = {
    // Primary Colors
    PRIMARY: '#28a745',
    PRIMARY_LIGHT: '#d4edda',
    PRIMARY_DARK: '#155724',
    PRIMARY_HOVER: '#218838',

    // Secondary Colors
    SECONDARY: '#6c757d',
    SECONDARY_LIGHT: '#f8f9fa',
    SECONDARY_DARK: '#495057',

    // Status Colors
    SUCCESS: '#28a745',
    SUCCESS_LIGHT: '#d4edda',
    SUCCESS_DARK: '#155724',

    DANGER: '#dc3545',
    DANGER_LIGHT: '#f8d7da',
    DANGER_DARK: '#721c24',

    WARNING: '#ffc107',
    WARNING_LIGHT: '#fff3cd',
    WARNING_DARK: '#856404',

    INFO: '#17a2b8',
    INFO_LIGHT: '#d1ecf1',
    INFO_DARK: '#0c5460',

    // Neutral Colors
    WHITE: '#ffffff',
    BLACK: '#000000',
    GRAY_100: '#f8f9fa',
    GRAY_200: '#e9ecef',
    GRAY_300: '#dee2e6',
    GRAY_400: '#ced4da',
    GRAY_500: '#adb5bd',
    GRAY_600: '#6c757d',
    GRAY_700: '#495057',
    GRAY_800: '#343a40',
    GRAY_900: '#212529',

    // Background Colors
    BG_PRIMARY: '#ffffff',
    BG_SECONDARY: '#f8f9fa',
    BG_SIDEBAR: '#f2f2f2',
    BG_CARD: '#ffffff',
    BG_OVERLAY: 'rgba(0, 0, 0, 0.5)',

    // Border Colors
    BORDER_LIGHT: '#e9ecef',
    BORDER_MEDIUM: '#dee2e6',
    BORDER_DARK: '#adb5bd',

    // Text Colors
    TEXT_PRIMARY: '#212529',
    TEXT_SECONDARY: '#6c757d',
    TEXT_MUTED: '#6c757d',
    TEXT_LIGHT: '#ffffff',
    TEXT_DARK: '#495057',

    // Chart Colors
    CHART_PRIMARY: '#28a745',
    CHART_SECONDARY: '#6c757d',
    CHART_SUCCESS: '#28a745',
    CHART_WARNING: '#ffc107',
    CHART_DANGER: '#dc3545',
    CHART_INFO: '#17a2b8',
    CHART_PURPLE: '#6f42c1',
    CHART_ORANGE: '#fd7e14',
    CHART_TEAL: '#20c997',
    CHART_PINK: '#e83e8c',
    CHART_INDIGO: '#6610f2',

    // Gradient Colors
    GRADIENT_PRIMARY: 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)',
    GRADIENT_SECONDARY: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
    GRADIENT_SUCCESS: 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)',
    GRADIENT_DANGER: 'linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%)',
    GRADIENT_WARNING: 'linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%)',

    // Shadow Colors
    SHADOW_LIGHT: 'rgba(0, 0, 0, 0.1)',
    SHADOW_MEDIUM: 'rgba(0, 0, 0, 0.15)',
    SHADOW_DARK: 'rgba(0, 0, 0, 0.25)',

    // Hover Colors
    HOVER_PRIMARY: '#218838',
    HOVER_SECONDARY: '#5a6268',
    HOVER_SUCCESS: '#218838',
    HOVER_DANGER: '#c82333',
    HOVER_WARNING: '#e0a800',
    HOVER_INFO: '#138496',

    // Focus Colors
    FOCUS_PRIMARY: '#28a745',
    FOCUS_SECONDARY: '#6c757d',
    FOCUS_SUCCESS: '#28a745',
    FOCUS_DANGER: '#dc3545',
    FOCUS_WARNING: '#ffc107',
    FOCUS_INFO: '#17a2b8',

    // Employee Status Colors
    EMPLOYEE_ACTIVE: '#28a745',
    EMPLOYEE_INACTIVE: '#6c757d',
    EMPLOYEE_ON_LEAVE: '#ffc107',
    EMPLOYEE_TERMINATED: '#dc3545',

    // Attendance Status Colors
    ATTENDANCE_PRESENT: '#28a745',
    ATTENDANCE_ABSENT: '#dc3545',
    ATTENDANCE_LATE: '#ffc107',
    ATTENDANCE_HALF_DAY: '#17a2b8',

    // Priority Colors
    PRIORITY_HIGH: '#dc3545',
    PRIORITY_MEDIUM: '#ffc107',
    PRIORITY_LOW: '#28a745',

    // Theme Colors
    THEME_LIGHT: '#ffffff',
    THEME_DARK: '#212529',
    THEME_SIDEBAR_LIGHT: '#f2f2f2',
    THEME_SIDEBAR_DARK: '#343a40',
};

// Color utility functions
export const getColorWithOpacity = (color, opacity) => {
    // Convert hex to rgba
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

export const getStatusColor = (status) => {
    const statusColors = {
        active: COLORS.SUCCESS,
        inactive: COLORS.SECONDARY,
        'on leave': COLORS.WARNING,
        terminated: COLORS.DANGER,
        present: COLORS.ATTENDANCE_PRESENT,
        absent: COLORS.ATTENDANCE_ABSENT,
        late: COLORS.ATTENDANCE_LATE,
        'half day': COLORS.ATTENDANCE_HALF_DAY,
    };
    return statusColors[status?.toLowerCase()] || COLORS.SECONDARY;
};

export const getPriorityColor = (priority) => {
    const priorityColors = {
        high: COLORS.PRIORITY_HIGH,
        medium: COLORS.PRIORITY_MEDIUM,
        low: COLORS.PRIORITY_LOW,
    };
    return priorityColors[priority?.toLowerCase()] || COLORS.SECONDARY;
};

// Export individual color groups for easier imports
export const PRIMARY_COLORS = {
    PRIMARY: COLORS.PRIMARY,
    PRIMARY_LIGHT: COLORS.PRIMARY_LIGHT,
    PRIMARY_DARK: COLORS.PRIMARY_DARK,
    PRIMARY_HOVER: COLORS.PRIMARY_HOVER,
};

export const STATUS_COLORS = {
    SUCCESS: COLORS.SUCCESS,
    DANGER: COLORS.DANGER,
    WARNING: COLORS.WARNING,
    INFO: COLORS.INFO,
};

export const NEUTRAL_COLORS = {
    WHITE: COLORS.WHITE,
    BLACK: COLORS.BLACK,
    GRAY_100: COLORS.GRAY_100,
    GRAY_200: COLORS.GRAY_200,
    GRAY_300: COLORS.GRAY_300,
    GRAY_400: COLORS.GRAY_400,
    GRAY_500: COLORS.GRAY_500,
    GRAY_600: COLORS.GRAY_600,
    GRAY_700: COLORS.GRAY_700,
    GRAY_800: COLORS.GRAY_800,
    GRAY_900: COLORS.GRAY_900,
};

export const CHART_COLORS = [
    COLORS.CHART_PRIMARY,
    COLORS.CHART_SECONDARY,
    COLORS.CHART_SUCCESS,
    COLORS.CHART_WARNING,
    COLORS.CHART_DANGER,
    COLORS.CHART_INFO,
    COLORS.CHART_PURPLE,
    COLORS.CHART_ORANGE,
    COLORS.CHART_TEAL,
    COLORS.CHART_PINK,
    COLORS.CHART_INDIGO,
];

export default COLORS;
