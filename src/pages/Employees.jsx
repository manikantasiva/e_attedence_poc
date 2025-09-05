import { useState } from "react";
import { Row, Col, Card, Button, Table, Badge, Form, InputGroup, Dropdown } from "react-bootstrap";
import { FaPlus, FaSearch, FaFilter, FaEye, FaEdit, FaTrash, FaUser } from "react-icons/fa";
import "../styles/Employee.css";
export default function Employees() {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");

    // Sample employee data - in real app, this would come from API
    const employees = [
        {
            id: 2563,
            name: "John Smith",
            email: "john.smith@company.com",
            role: "UI/UX Designer",
            department: "Design",
            status: "Active",
            joinDate: "2023-01-15",
            tl: "Swidden V.",
            avatar: null
        },
        {
            id: 2567,
            name: "Anika Dorwart",
            email: "anika.dorwart@company.com",
            role: "React Developer",
            department: "Development",
            status: "Active",
            joinDate: "2023-03-20",
            tl: "Kadin C.",
            avatar: null
        },
        {
            id: 2569,
            name: "Alfredo Saris",
            email: "alfredo.saris@company.com",
            role: "Graphic Designer",
            department: "Design",
            status: "Inactive",
            joinDate: "2022-11-10",
            tl: "Kaiya F.",
            avatar: null
        },
        {
            id: 2572,
            name: "Jakob Gouse",
            email: "jakob.gouse@company.com",
            role: "Software Developer",
            department: "Development",
            status: "Active",
            joinDate: "2023-05-08",
            tl: "Talan T.",
            avatar: null
        },
        {
            id: 2575,
            name: "Sarah Johnson",
            email: "sarah.johnson@company.com",
            role: "Project Manager",
            department: "Management",
            status: "Active",
            joinDate: "2022-08-12",
            tl: "Mike R.",
            avatar: null
        },
        {
            id: 2578,
            name: "David Wilson",
            email: "david.wilson@company.com",
            role: "Data Analyst",
            department: "Analytics",
            status: "On Leave",
            joinDate: "2023-02-28",
            tl: "Lisa K.",
            avatar: null
        }
    ];

    const filteredEmployees = employees.filter(employee => {
        const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            employee.role.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = filterStatus === "all" || employee.status.toLowerCase() === filterStatus.toLowerCase();

        return matchesSearch && matchesStatus;
    });

    const getStatusBadge = (status) => {
        switch (status.toLowerCase()) {
            case 'active':
                return <Badge bg="success">Active</Badge>;
            case 'inactive':
                return <Badge bg="secondary">Inactive</Badge>;
            case 'on leave':
                return <Badge bg="warning">On Leave</Badge>;
            default:
                return <Badge bg="secondary">{status}</Badge>;
        }
    };

    return (
        <div className="employees-page">
            <div className="page-header mb-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h1 className="page-title">Employees</h1>
                        <p className="page-subtitle text-muted">Manage your team members</p>
                    </div>
                    <Button variant="primary" className="addemployee_btn d-flex align-items-center gap-2">
                        <FaPlus /> Add Employee
                    </Button>
                </div>
            </div>

            {/* Filters and Search */}
            <Card className="mb-4">
                <Card.Body>
                    <Row className="align-items-center">
                        <Col md={6}>
                            <InputGroup>
                                <InputGroup.Text>
                                    <FaSearch />
                                </InputGroup.Text>
                                <Form.Control
                                    type="text"
                                    placeholder="Search employees..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </InputGroup>
                        </Col>
                        <Col md={3}>
                            <Form.Select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="on leave">On Leave</option>
                            </Form.Select>
                        </Col>
                        <Col md={3} className="text-end">
                            <Button variant="outline-secondary" className="d-flex align-items-center gap-2">
                                <FaFilter /> More Filters
                            </Button>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>

            {/* Employees Table */}
            <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">
                        Employee List ({filteredEmployees.length} employees)
                    </h5>
                    <div className="d-flex gap-2">
                        <Button variant="outline-secondary" size="sm">
                            Export
                        </Button>
                        <Button variant="outline-secondary" size="sm">
                            Import
                        </Button>
                    </div>
                </Card.Header>
                <Card.Body className="p-0">
                    <div className="table-responsive">
                        <Table className="mb-0">
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Role</th>
                                    <th>Department</th>
                                    <th>Status</th>
                                    <th>Join Date</th>
                                    <th>Team Lead</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredEmployees.map((employee, index) => (
                                    <tr key={index}>
                                        <td>
                                            <div className="d-flex align-items-center">
                                                <div className="employee-avatar me-3">
                                                    {employee.avatar ? (
                                                        <img
                                                            src={employee.avatar}
                                                            alt={employee.name}
                                                            className="avatar-img"
                                                        />
                                                    ) : (
                                                        <FaUser className="avatar-icon" />
                                                    )}
                                                </div>
                                                <div>
                                                    <div className="employee-name">{employee.name}</div>
                                                    <div className="employee-email text-muted">{employee.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{employee.role}</td>
                                        <td>{employee.department}</td>
                                        <td>{getStatusBadge(employee.status)}</td>
                                        <td>{new Date(employee.joinDate).toLocaleDateString()}</td>
                                        <td>{employee.tl}</td>
                                        <td>
                                            <div className="d-flex gap-1">
                                                <Button variant="link" size="sm" title="View" className="action-btn view-btn">
                                                    <FaEye />
                                                </Button>
                                                <Button variant="link" size="sm" title="Edit" className="action-btn edit-btn">
                                                    <FaEdit />
                                                </Button>
                                                <Button variant="link" size="sm" title="Delete" className="action-btn delete-btn">
                                                    <FaTrash />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>
                </Card.Body>
            </Card>

            {/* Pagination */}
            <div className="d-flex justify-content-between align-items-center mt-4">
                <div className="text-muted">
                    Showing 1 to {filteredEmployees.length} of {filteredEmployees.length} entries
                </div>
                <div className="d-flex gap-2">
                    <Button variant="outline-secondary" size="sm" disabled>Previous</Button>
                    <Button variant="primary" size="sm">1</Button>
                    <Button variant="outline-secondary" size="sm">2</Button>
                    <Button variant="outline-secondary" size="sm">3</Button>
                    <Button variant="outline-secondary" size="sm">Next</Button>
                </div>
            </div>
        </div>
    );
}
