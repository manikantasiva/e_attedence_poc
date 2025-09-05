import { useState } from "react";
import { Nav } from "react-bootstrap";
import {
    FaHome,
    FaDollarSign,
    FaUsers,
    FaCalendarAlt,
    FaBriefcase,
    FaUser,
    FaQuestionCircle,
    FaCog,
    FaSun,
    FaMoon,
    FaChevronDown,
    FaTimes
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
    const [expandedItems, setExpandedItems] = useState({});
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        {
            id: 'overview',
            label: 'Overview',
            icon: FaHome,
            path: '/dashboard',
            section: 'general'
        },
        {
            id: 'payroll',
            label: 'Payroll',
            icon: FaDollarSign,
            section: 'general',
            hasSubmenu: true,
            submenu: [
                { label: 'Salary', path: '/payroll/salary' },
            ]
        },
        {
            id: 'employee',
            label: 'Employee',
            icon: FaUsers,
            section: 'general',
            hasSubmenu: true,
            submenu: [
                { label: 'Employee List', path: '/employees' },
            ]
        },
        {
            id: 'attendance',
            label: 'Attendance',
            icon: FaCalendarAlt,
            section: 'general',
            hasSubmenu: true,
            submenu: [
                { label: 'Daily Attendance', path: '/attendance/daily' },
                { label: 'Reports', path: '/attendance/reports' }
            ]
        },
        {
            id: 'jobs',
            label: 'Jobs',
            icon: FaBriefcase,
            section: 'management',
            hasSubmenu: true,
            submenu: [
                { label: 'Job Listings', path: '/jobs' },
                { label: 'Post Job', path: '/jobs/post' }
            ]
        },
       
        {
            id: 'calendar',
            label: 'Holidays Calendar',
            icon: FaCalendarAlt,
            path: '/calendar',
            section: 'management'
        },
        {
            id: 'help',
            label: 'Help center',
            icon: FaQuestionCircle,
            path: '/help',
            section: 'support'
        },
        {
            id: 'settings',
            label: 'Setting',
            icon: FaCog,
            path: '/settings',
            section: 'support'
        }
    ];

    const toggleExpanded = (itemId) => {
        setExpandedItems(prev => ({
            ...prev,
            [itemId]: !prev[itemId]
        }));
    };

    const handleItemClick = (item) => {
        if (item.path) {
            navigate(item.path);
            onClose();
        } else if (item.hasSubmenu) {
            toggleExpanded(item.id);
        }
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    const groupedItems = menuItems.reduce((acc, item) => {
        if (!acc[item.section]) {
            acc[item.section] = [];
        }
        acc[item.section].push(item);
        return acc;
    }, {});

    const sectionTitles = {
        general: 'General',
        management: 'Management',
        support: 'Support'
    };

    return (
        <>
            {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
            <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-header">
                  
                    <div className="header-left">
                    <button className="close-btn d-md-none" onClick={onClose}>
                        <FaTimes />
                    </button>
                <div className="logo">
                    <span className="logo-icon">J</span>
                    <span className="logo-text">JyomX</span>
                </div>
            </div>
                </div>

                <Nav className="flex-column sidebar-nav">
                    {Object.entries(groupedItems).map(([section, items]) => (
                        <div key={section} className="nav-section">
                            <div className="section-title">{sectionTitles[section]}</div>
                            {items.map((item) => (
                                <div key={item.id}>
                                    <Nav.Link
                                        className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                                        onClick={() => handleItemClick(item)}
                                    >
                                        <item.icon className="nav-icon" />
                                        <span className="nav-label">{item.label}</span>
                                        {item.hasSubmenu && (
                                            <FaChevronDown
                                                className={`chevron ${expandedItems[item.id] ? 'expanded' : ''}`}
                                            />
                                        )}
                                    </Nav.Link>

                                    {item.hasSubmenu && expandedItems[item.id] && (
                                        <div className="submenu">
                                            {item.submenu.map((subItem, index) => (
                                                <Nav.Link
                                                    key={index}
                                                    className={`submenu-item ${isActive(subItem.path) ? 'active' : ''}`}
                                                    onClick={() => {
                                                        navigate(subItem.path);
                                                        onClose();
                                                    }}
                                                >
                                                    {subItem.label}
                                                </Nav.Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}
                </Nav>

                <div className="sidebar-footer">
                    <div className="theme-toggle">
                        <button className="theme-btn active">
                            {/* <FaSun /> */}
                            <p className="logout_text">Logout</p>
                        </button>
                        {/* <button className="theme-btn">
                            <FaMoon />
                        </button> */}
                    </div>
                </div>
            </aside>
        </>
    );
}
