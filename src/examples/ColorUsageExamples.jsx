// Color Usage Examples - Different ways to apply colors from colorConstants
import React from 'react';
import { COLORS, getStatusColor, getPriorityColor } from '../utils/colorConstants';

// Method 1: Using CSS Variables (Recommended for CSS files)
const CSSVariableExample = () => {
    return (
        <div>
            <h3>Method 1: CSS Variables (for CSS files)</h3>
            <p>In your CSS files, use CSS variables:</p>
            <pre>{`
/* In your CSS file */
.primary-button {
  background-color: var(--color-primary);
  color: var(--color-white);
  border: 1px solid var(--color-primary);
}

.secondary-text {
  color: var(--color-text-secondary);
}

.success-card {
  background-color: var(--color-success-light);
  border: 1px solid var(--color-success);
}
      `}</pre>
        </div>
    );
};

// Method 2: Inline Styles with JavaScript Constants
const InlineStyleExample = () => {
    const buttonStyle = {
        backgroundColor: COLORS.PRIMARY,
        color: COLORS.WHITE,
        border: `1px solid ${COLORS.PRIMARY}`,
        padding: '10px 20px',
        borderRadius: '5px',
        cursor: 'pointer',
    };

    const cardStyle = {
        backgroundColor: COLORS.BG_CARD,
        border: `1px solid ${COLORS.BORDER_LIGHT}`,
        boxShadow: `0 2px 10px ${COLORS.SHADOW_LIGHT}`,
        padding: '20px',
        borderRadius: '10px',
        margin: '10px 0',
    };

    return (
        <div>
            <h3>Method 2: Inline Styles with JavaScript Constants</h3>
            <button style={buttonStyle}>Primary Button</button>
            <div style={cardStyle}>
                <p style={{ color: COLORS.TEXT_PRIMARY }}>This is a card with inline styles</p>
                <p style={{ color: COLORS.TEXT_SECONDARY }}>Using color constants from JavaScript</p>
            </div>
        </div>
    );
};

// Method 3: Dynamic Colors Based on Status
const DynamicColorExample = () => {
    const employees = [
        { name: 'John Doe', status: 'active' },
        { name: 'Jane Smith', status: 'inactive' },
        { name: 'Bob Johnson', status: 'on leave' },
    ];

    const getEmployeeCardStyle = (status) => ({
        padding: '15px',
        margin: '10px 0',
        borderRadius: '8px',
        border: `2px solid ${getStatusColor(status)}`,
        backgroundColor: `${getStatusColor(status)}20`, // 20% opacity
    });

    const getStatusTextStyle = (status) => ({
        color: getStatusColor(status),
        fontWeight: 'bold',
    });

    return (
        <div>
            <h3>Method 3: Dynamic Colors Based on Status</h3>
            {employees.map((employee, index) => (
                <div key={index} style={getEmployeeCardStyle(employee.status)}>
                    <p style={{ color: COLORS.TEXT_PRIMARY, margin: 0 }}>
                        {employee.name}
                    </p>
                    <p style={getStatusTextStyle(employee.status)}>
                        Status: {employee.status.toUpperCase()}
                    </p>
                </div>
            ))}
        </div>
    );
};

// Method 4: Styled Components (if using styled-components)
const StyledComponentsExample = () => {
    // This is just an example - you'd need to install styled-components
    const StyledButton = `
    background-color: ${COLORS.PRIMARY};
    color: ${COLORS.WHITE};
    border: 1px solid ${COLORS.PRIMARY};
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      background-color: ${COLORS.PRIMARY_HOVER};
      transform: translateY(-1px);
    }
    
    &:active {
      transform: translateY(0);
    }
  `;

    return (
        <div>
            <h3>Method 4: Styled Components</h3>
            <p>If using styled-components, you can use JavaScript constants directly:</p>
            <pre>{StyledButton}</pre>
        </div>
    );
};

// Method 5: CSS Classes with CSS Variables
const CSSClassExample = () => {
    return (
        <div>
            <h3>Method 5: CSS Classes with CSS Variables</h3>
            <p>Define CSS classes that use CSS variables:</p>
            <pre>{`
/* In your CSS file */
.metric-card {
  background-color: var(--color-bg-card);
  border: 1px solid var(--color-border-light);
  box-shadow: 0 2px 10px var(--color-shadow-light);
  border-radius: 1rem;
  padding: 1.5rem;
  transition: transform 0.2s ease;
}

.metric-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 20px var(--color-shadow-medium);
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 600;
}

.status-active {
  background-color: var(--color-success-light);
  color: var(--color-success-dark);
}

.status-inactive {
  background-color: var(--color-secondary-light);
  color: var(--color-secondary-dark);
}
      `}</pre>
        </div>
    );
};

// Method 6: Conditional Styling
const ConditionalStylingExample = () => {
    const getPriorityStyle = (priority) => {
        const baseStyle = {
            padding: '8px 16px',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '14px',
        };

        switch (priority.toLowerCase()) {
            case 'high':
                return {
                    ...baseStyle,
                    backgroundColor: COLORS.PRIORITY_HIGH,
                    color: COLORS.WHITE,
                };
            case 'medium':
                return {
                    ...baseStyle,
                    backgroundColor: COLORS.PRIORITY_MEDIUM,
                    color: COLORS.BLACK,
                };
            case 'low':
                return {
                    ...baseStyle,
                    backgroundColor: COLORS.PRIORITY_LOW,
                    color: COLORS.WHITE,
                };
            default:
                return {
                    ...baseStyle,
                    backgroundColor: COLORS.SECONDARY,
                    color: COLORS.WHITE,
                };
        }
    };

    const tasks = [
        { title: 'Fix critical bug', priority: 'high' },
        { title: 'Update documentation', priority: 'medium' },
        { title: 'Code review', priority: 'low' },
    ];

    return (
        <div>
            <h3>Method 6: Conditional Styling</h3>
            {tasks.map((task, index) => (
                <div key={index} style={{ margin: '10px 0' }}>
                    <span style={getPriorityStyle(task.priority)}>
                        {task.priority.toUpperCase()}
                    </span>
                    <span style={{ marginLeft: '10px', color: COLORS.TEXT_PRIMARY }}>
                        {task.title}
                    </span>
                </div>
            ))}
        </div>
    );
};

// Method 7: Theme-based Colors
const ThemeBasedExample = () => {
    const theme = 'light'; // This could come from context or state

    const getThemeColors = () => {
        if (theme === 'dark') {
            return {
                background: COLORS.GRAY_900,
                text: COLORS.WHITE,
                card: COLORS.GRAY_800,
                border: COLORS.GRAY_700,
            };
        }
        return {
            background: COLORS.BG_PRIMARY,
            text: COLORS.TEXT_PRIMARY,
            card: COLORS.BG_CARD,
            border: COLORS.BORDER_LIGHT,
        };
    };

    const themeColors = getThemeColors();

    const themeStyle = {
        backgroundColor: themeColors.background,
        color: themeColors.text,
        padding: '20px',
        borderRadius: '10px',
        border: `1px solid ${themeColors.border}`,
    };

    return (
        <div>
            <h3>Method 7: Theme-based Colors</h3>
            <div style={themeStyle}>
                <p>Current theme: {theme}</p>
                <p>This content adapts to the theme colors</p>
            </div>
        </div>
    );
};

// Main Component
const ColorUsageExamples = () => {
    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1>Color Usage Examples</h1>
            <p>Here are different ways to apply colors from the colorConstants file:</p>

            <CSSVariableExample />
            <hr style={{ margin: '30px 0' }} />

            <InlineStyleExample />
            <hr style={{ margin: '30px 0' }} />

            <DynamicColorExample />
            <hr style={{ margin: '30px 0' }} />

            <StyledComponentsExample />
            <hr style={{ margin: '30px 0' }} />

            <CSSClassExample />
            <hr style={{ margin: '30px 0' }} />

            <ConditionalStylingExample />
            <hr style={{ margin: '30px 0' }} />

            <ThemeBasedExample />
        </div>
    );
};

export default ColorUsageExamples;
