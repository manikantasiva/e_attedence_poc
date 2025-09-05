import { FaBars, FaSearch, FaEnvelope, FaBell, FaCog, FaUser, FaChevronDown } from "react-icons/fa";
import { Form, InputGroup, Dropdown } from "react-bootstrap";

export default function Header({ onToggleSidebar }) {
    return (
        <header className="dashboard-header">
            <div className="header-left">
                <button
                    className="sidebar-toggle d-md-none"
                    onClick={onToggleSidebar}
                >
                    <FaBars />
                </button>
                <div className="logo">
                    <span className="logo-icon">J</span>
                    <span className="logo-text">JyomX</span>
                </div>
            </div>

            <div className="header-center">
                <InputGroup className="search-bar">
                    <InputGroup.Text>
                        <FaSearch />
                    </InputGroup.Text>
                    <Form.Control
                        type="text"
                        placeholder="Search"
                        className="search-input"
                    />
                </InputGroup>
            </div>

            <div className="header-right">
                <div className="header-icons">
                    <button className="icon-btn">
                        <FaEnvelope />
                    </button>
                    <button className="icon-btn">
                        <FaBell />
                    </button>
                    <button className="icon-btn">
                        <FaCog />
                    </button>
                </div>

                <Dropdown>
                    <Dropdown.Toggle as="button" className="user-profile-btn">
                        <div className="user-avatar">
                            <FaUser />
                        </div>
                        <FaChevronDown className="dropdown-arrow" />
                    </Dropdown.Toggle>
                    <Dropdown.Menu align="end">
                        <Dropdown.Item>Profile</Dropdown.Item>
                        <Dropdown.Item>Settings</Dropdown.Item>
                        <Dropdown.Divider />
                        <Dropdown.Item>Logout</Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>


            </div>
        </header>
    );
}
