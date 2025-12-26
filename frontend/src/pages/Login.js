import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await authAPI.login(email, password);

            if (response.token) {
                login(response.user, response.token);
                navigate('/dashboard');
            } else {
                setError(response.message || 'Login failed');
            }
        } catch (err) {
            setError('An error occurred during login');
        } finally {
            setLoading(false);
        }
    };

    const demoLogins = [
        { email: 'demo.student@example.com', password: 'demostudent123', type: 'Student' },
        { email: 'demo.company@example.com', password: 'democompany123', type: 'Company' },
        { email: 'admin@example.com', password: 'admin123', type: 'Admin' },
    ];

    const handleDemoLogin = (demoEmail, demoPassword) => {
        setEmail(demoEmail);
        setPassword(demoPassword);
    };

    return (
        <div className="bg-light min-vh-100 d-flex align-items-center py-5">
            <Container>
                <Row className="justify-content-center">
                    <Col md={10} lg={8}>
                        <Card className="shadow-lg border-0">
                            <Row className="g-0">
                                <Col md={6} className="bg-primary text-white p-5 d-flex flex-column justify-content-center">
                                    <h2 className="fw-bold mb-4">
                                        <i className="bi bi-briefcase-fill me-2"></i>
                                        Welcome Back!
                                    </h2>
                                    <p className="lead">Sign in to access your internship portal account</p>
                                    <hr className="my-4 bg-white" />
                                    <h5 className="mb-3">Quick Demo Access:</h5>
                                    {demoLogins.map((demo, index) => (
                                        <Button
                                            key={index}
                                            variant="light"
                                            className="mb-2 text-start"
                                            onClick={() => handleDemoLogin(demo.email, demo.password)}
                                        >
                                            <i className="bi bi-person-badge me-2"></i>
                                            {demo.type} Demo
                                        </Button>
                                    ))}
                                </Col>

                                <Col md={6} className="p-5">
                                    <h3 className="mb-4 fw-bold">Login</h3>

                                    {error && <Alert variant="danger">{error}</Alert>}

                                    <Form onSubmit={handleSubmit}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Email Address</Form.Label>
                                            <Form.Control
                                                type="email"
                                                placeholder="Enter your email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control
                                                type="password"
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </Form.Group>

                                        <Button
                                            variant="primary"
                                            type="submit"
                                            className="w-100 py-2 fw-bold"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                                    Logging in...
                                                </>
                                            ) : (
                                                'Login'
                                            )}
                                        </Button>
                                    </Form>

                                    <hr className="my-4" />

                                    <p className="text-center mb-0">
                                        Don't have an account?{' '}
                                        <Link to="/register" className="text-primary fw-bold">
                                            Sign up here
                                        </Link>
                                    </p>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Login;
