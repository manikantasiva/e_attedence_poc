import { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaEye, FaEyeSlash, FaApple, FaGoogle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function Login() {
    const [form, setForm] = useState({ fullName: "", email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Check if email and password are not empty
        if (form.email.trim() !== "" && form.password.trim() !== "") {
            console.log("Login data:", form);
            // TODO: Call API for login/register
            // For now, navigate to dashboard
            navigate("/dashboard");
        } else {
            alert("Please fill in both email and password fields");
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <Container fluid className="login-container vh-100 d-flex align-items-center justify-content-center">
            <Card className="login-card p-0 shadow-lg">
                <Row className="g-0 h-100">
                    {/* Left Side: Form */}
                    <Col xs={12} md={5} className="login-form-col p-4 p-md-5 d-flex flex-column justify-content-center">
                        <h2 className="mb-3 mb-md-4 text-center text-md-start">Login</h2>
                        <p className="mb-3 mb-md-4 text-center text-md-start text-muted">Sign in to your account</p>

                        <Form onSubmit={handleSubmit}>

                            <Form.Group controlId="email" className="mb-3">
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    className="custom-input"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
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
                                    />
                                    <span className="password-toggle-icon" onClick={togglePasswordVisibility}>
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </span>
                                </div>
                            </Form.Group>

                            <Button type="submit" className="w-100 mb-3 custom-submit-btn">
                                Login
                            </Button>
                        </Form>

                        <p className="text-center mb-3 text-muted">Or sign in with</p>
                        <div className="d-flex justify-content-center mb-4">
                            <Button className="social-btn apple-btn me-2">
                                <FaApple /> Apple
                            </Button>
                            <Button className="social-btn google-btn">
                                <FaGoogle /> Google
                            </Button>
                        </div>

                        <p className="text-center mt-auto text-muted">
                            Don't have an account? <a href="/register" className="text-decoration-none">Sign up</a>
                        </p>
                    </Col>

                    {/* Right Side: Image */}
                    <Col xs={12} md={7} className="login-image-col d-flex align-items-center justify-content-center">
                        <img
                            src="/images/school-desk.jpg"
                            alt="Login"
                            className="login-image img-fluid"
                        />
                    </Col>
                </Row>
            </Card>
        </Container>
    );
}
