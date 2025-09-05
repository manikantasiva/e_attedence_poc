import { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaEye, FaEyeSlash, FaApple, FaGoogle } from "react-icons/fa";
import "../styles/Register.css";

export default function Register() {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        role: "student"
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate passwords match
        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        console.log("Register data:", form);
        // TODO: Call API for registration
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const toggleConfirmPasswordVisibility = () => {
        setShowConfirmPassword(!showConfirmPassword);
    };

    return (
        <Container fluid className="register-container vh-100 d-flex align-items-center justify-content-center">
            <Card className="register-card p-0 shadow-lg">
                <Row className="g-0 h-100">
                    {/* Left Side: Form */}
                    <Col xs={12} md={5} className="register-form-col p-4 p-md-5 d-flex flex-column justify-content-center">
                        <h2 className="mb-3 mb-md-4 text-center text-md-start">Create an account</h2>
                        <p className="mb-3 mb-md-4 text-center text-md-start text-muted">Join E-Attendance and manage your attendance efficiently</p>

                        <Form onSubmit={handleSubmit}>
                            <Form.Group controlId="fullName" className="mb-3">
                                <Form.Control
                                    type="text"
                                    name="fullName"
                                    placeholder="Full Name"
                                    className="custom-input"
                                    value={form.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group controlId="email" className="mb-3">
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    className="custom-input"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group controlId="phone" className="mb-3">
                                <Form.Control
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number"
                                    className="custom-input"
                                    value={form.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group controlId="role" className="mb-3">
                                <Form.Select
                                    name="role"
                                    className="custom-input"
                                    value={form.role}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="student">Student</option>
                                    <option value="teacher">Teacher</option>
                                    <option value="admin">Administrator</option>
                                </Form.Select>
                            </Form.Group>

                            <Form.Group controlId="password" className="mb-3">
                                <div className="password-input-wrapper">
                                    <Form.Control
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Password"
                                        className="custom-input"
                                        value={form.password}
                                        onChange={handleChange}
                                        required
                                        minLength="6"
                                    />
                                    <span className="password-toggle-icon" onClick={togglePasswordVisibility}>
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </span>
                                </div>
                            </Form.Group>

                            <Form.Group controlId="confirmPassword" className="mb-3">
                                <div className="password-input-wrapper">
                                    <Form.Control
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        placeholder="Confirm Password"
                                        className="custom-input"
                                        value={form.confirmPassword}
                                        onChange={handleChange}
                                        required
                                        minLength="6"
                                    />
                                    <span className="password-toggle-icon" onClick={toggleConfirmPasswordVisibility}>
                                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                    </span>
                                </div>
                            </Form.Group>

                            <Button type="submit" className="w-100 mb-3 custom-submit-btn">
                                Create Account
                            </Button>
                        </Form>

                        <p className="text-center mb-3 text-muted">Or sign up with</p>
                        <div className="d-flex justify-content-center mb-4">
                            <Button className="social-btn apple-btn me-2">
                                <FaApple /> Apple
                            </Button>
                            <Button className="social-btn google-btn">
                                <FaGoogle /> Google
                            </Button>
                        </div>

                        <p className="text-center mt-auto text-muted">
                            Already have an account? <a href="/" className="text-decoration-none">Sign in</a>
                        </p>
                    </Col>

                    {/* Right Side: Image */}
                    <Col xs={12} md={7} className="register-image-col d-flex align-items-center justify-content-center">
                        <img
                            src="/images/school-desk.jpg"
                            alt="Register"
                            className="register-image img-fluid"
                        />
                    </Col>
                </Row>
            </Card>
        </Container>
    );
}
