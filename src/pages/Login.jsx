import { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";

export default function Login() {
    const [form, setForm] = useState({ username: "", password: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login data:", form);
        // TODO: call API for login
    };

    return (
        <Container fluid className="vh-100 d-flex align-items-center bg-light">
            <Row className="w-100">
                {/* Left side image */}
                <Col
                    md={6}
                    className="d-md-flex align-items-center justify-content-center bg-white"
                >
                    <img
                        src="/images/school-desk.jpg"
                        alt="Login"
                        className="img-fluid rounded shadow"
                        style={{ maxHeight: "80%", objectFit: "cover" }}
                    />
                </Col>

                {/* Right side form */}
                <Col
                    xs={12}
                    md={6}
                    className="d-flex align-items-center justify-content-center"
                >
                    <Card className="p-4 shadow-lg w-75" style={{ maxWidth: "400px" }}>
                        <h3 className="text-center mb-4">E-Attendance Login</h3>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group controlId="username" className="mb-3">
                                <Form.Control
                                    type="text"
                                    name="username"
                                    placeholder="Username"
                                    value={form.username}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group controlId="password" className="mb-3">
                                <Form.Control
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Button type="submit" variant="primary" className="w-100 mb-3">
                                Login
                            </Button>
                        </Form>
                        <p className="text-center mb-0">
                            Don’t have an account?{" "}
                            <a href="/register" className="text-decoration-none">
                                Register
                            </a>
                        </p>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
