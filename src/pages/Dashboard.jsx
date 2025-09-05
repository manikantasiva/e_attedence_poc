import { Row, Col, Card, Button, Table, Badge } from "react-bootstrap";
import { FaPlus, FaEye, FaUserPlus, FaUserMinus, FaUserTimes, FaCalendarAlt, FaUser } from "react-icons/fa";

export default function Dashboard() {
    // Sample data - in real app, this would come from API
    const metrics = [
        { title: "Total Present", value: "99", icon: FaUserPlus, color: "success" },
        { title: "Total Absent", value: "15", icon: FaUserMinus, color: "danger" },
        { title: "Total On Leave", value: "06", icon: FaUserTimes, color: "warning" }
    ];

    const employees = [
        { id: 2563, name: "John Smith", role: "UI/UX Designer", status: "Active", tl: "Swidden V." },
        { id: 2567, name: "Anika Dorwart", role: "React Developer", status: "Active", tl: "Kadin C." },
        { id: 2569, name: "Alfredo Saris", role: "Graphic Designer", status: "Inactive", tl: "Kaiya F." },
        { id: 2572, name: "Jakob Gouse", role: "Software Developer", status: "Active", tl: "Talan T." }
    ];

    const events = [
        { title: "Marketing Meeting", type: "Meeting", time: "8:00 am", date: "07/08/2024" },
        { title: "Development meeting", type: "Job interview", time: "10:00 am", date: "08/08/2024" },
        { title: "Safety", type: "Consulting", time: "11:30 am", date: "10/08/2024" },
        { title: "Meeting with Designer", type: "Meeting", time: "13:00 pm", date: "11/08/2024" }
    ];

    const birthdays = [
        { name: "Madelyn Philips", role: "Sr. UX/UI Designer", date: "12/08/2024" },
        { name: "Ann Stanton", role: "HR Manager", date: "20/08/2024" },
        { name: "Terry Saris", role: "Software Developer", date: "22/08/2024" },
        { name: "Jordyn Curtis", role: "Design Head", date: "28/08/2024" }
    ];

    return (
        <div className="dashboard-page">
            <div className="page-header mb-4">
                <h1 className="page-title">Dashboard</h1>
            </div>

            {/* Welcome Card */}
            <Row className="mb-4">
                <Col lg={6}>
                    <Card className="welcome-card">
                        <Card.Body className="d-flex align-items-center">
                            <div className="welcome-illustration me-4">
                                <div className="illustration-bg">
                                    <div className="illustration-woman"></div>
                                    <div className="floating-elements">
                                        <div className="element clock"></div>
                                        <div className="element paper-plane"></div>
                                        <div className="element checkmark"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="welcome-content">
                                <h3 className="welcome-title">HELLO SCARLETTE!</h3>
                                <p className="welcome-text">
                                    Good morning! You have 45 new applications. It's a lot of work for today! So let's get started.
                                </p>
                                <Button variant="success" className="review-btn">
                                    Review it
                                </Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Metrics Cards */}
            <Row className="mb-4">
                {metrics.map((metric, index) => (
                    <Col md={4} key={index} className="mb-3">
                        <Card className="metric-card">
                            <Card.Body className="text-center">
                                <div className="metric-icon">
                                    <metric.icon className={`text-${metric.color}`} />
                                </div>
                                <h2 className="metric-value">{metric.value}</h2>
                                <p className="metric-title">{metric.title}</p>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Charts Row */}
            <Row className="mb-4">
                <Col lg={8}>
                    <Card className="chart-card">
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">Team Performance</h5>
                            <select className="form-select form-select-sm" style={{ width: 'auto' }}>
                                <option>Last year</option>
                                <option>This year</option>
                            </select>
                        </Card.Header>
                        <Card.Body>
                            <div className="chart-placeholder">
                                <div className="chart-legend">
                                    <div className="legend-item">
                                        <span className="legend-dot designer"></span>
                                        Designer Team
                                    </div>
                                    <div className="legend-item">
                                        <span className="legend-dot developer"></span>
                                        Developer Team
                                    </div>
                                </div>
                                <div className="chart-area">
                                    <p className="text-muted text-center">Chart visualization would go here</p>
                                    <p className="text-center">
                                        <small>Design: 55k | Developer: 50k (June)</small>
                                    </p>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={4}>
                    <Card className="chart-card">
                        <Card.Header>
                            <h5 className="mb-0">Total Employee</h5>
                        </Card.Header>
                        <Card.Body>
                            <div className="donut-chart-placeholder">
                                <div className="donut-chart"></div>
                                <div className="chart-legend-vertical">
                                    <div className="legend-item">Software engineer: 50</div>
                                    <div className="legend-item">UI/UX Designer: 28</div>
                                    <div className="legend-item">Data Analyst: 25</div>
                                    <div className="legend-item">Mobile Development: 10</div>
                                    <div className="legend-item">Project Manager: 7</div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Bottom Row */}
            <Row>
                <Col lg={6}>
                    <Card className="table-card">
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">Employee Status</h5>
                            <div className="d-flex gap-2">
                                <Button variant="outline-secondary" size="sm">Sort & Filter</Button>
                                <input type="text" className="form-control form-control-sm" placeholder="Search" style={{ width: '150px' }} />
                            </div>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <Table responsive className="mb-0">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Job role</th>
                                        <th>Status</th>
                                        <th>TL</th>
                                        <th>View</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employees.map((employee, index) => (
                                        <tr key={index}>
                                            <td>{employee.id}</td>
                                            <td>{employee.name}</td>
                                            <td>{employee.role}</td>
                                            <td>
                                                <Badge bg={employee.status === 'Active' ? 'success' : 'secondary'}>
                                                    {employee.status}
                                                </Badge>
                                            </td>
                                            <td>{employee.tl}</td>
                                            <td>
                                                <Button variant="link" size="sm">
                                                    <FaEye />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={3}>
                    <Card className="events-card">
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">Events and Meetings</h5>
                            <Button variant="outline-primary" size="sm">
                                <FaPlus /> Add
                            </Button>
                        </Card.Header>
                        <Card.Body>
                            {events.map((event, index) => (
                                <div key={index} className="event-item">
                                    <div className="event-icon">
                                        <FaCalendarAlt />
                                    </div>
                                    <div className="event-details">
                                        <div className="event-title">{event.title}</div>
                                        <div className="event-type">({event.type})</div>
                                        <div className="event-time">{event.time}, {event.date}</div>
                                    </div>
                                </div>
                            ))}
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={3}>
                    <Card className="birthdays-card">
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">Birthdays</h5>
                            <select className="form-select form-select-sm" style={{ width: 'auto' }}>
                                <option>This month</option>
                                <option>Next month</option>
                            </select>
                        </Card.Header>
                        <Card.Body>
                            {birthdays.map((birthday, index) => (
                                <div key={index} className="birthday-item">
                                    <div className="birthday-avatar">
                                        <FaUser />
                                    </div>
                                    <div className="birthday-details">
                                        <div className="birthday-name">{birthday.name}</div>
                                        <div className="birthday-role">{birthday.role}</div>
                                        <div className="birthday-date">{birthday.date}</div>
                                    </div>
                                </div>
                            ))}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
