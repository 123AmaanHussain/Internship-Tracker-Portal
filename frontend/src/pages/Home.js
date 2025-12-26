import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <div className="bg-primary text-white py-5">
                <Container>
                    <Row className="align-items-center py-5">
                        <Col lg={6}>
                            <h1 className="display-4 fw-bold mb-4">
                                Find Your Dream Internship
                            </h1>
                            <p className="lead mb-4">
                                Connect students, companies, and colleges on one comprehensive platform.
                                Discover opportunities, manage applications, and track placements seamlessly.
                            </p>
                            <div className="d-flex gap-3">
                                <Button as={Link} to="/register" variant="light" size="lg" className="px-4">
                                    Get Started
                                </Button>
                                <Button as={Link} to="/internships" variant="outline-light" size="lg" className="px-4">
                                    Browse Internships
                                </Button>
                            </div>
                        </Col>
                        <Col lg={6} className="text-center mt-5 mt-lg-0">
                            <div className="bg-white bg-opacity-10 rounded-3 p-5">
                                <i className="bi bi-briefcase-fill" style={{ fontSize: '8rem' }}></i>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Features Section */}
            <Container className="py-5">
                <h2 className="text-center mb-5 fw-bold">Platform Features</h2>
                <Row className="g-4">
                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm">
                            <Card.Body className="text-center p-4">
                                <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-4 mb-3">
                                    <i className="bi bi-mortarboard-fill text-primary" style={{ fontSize: '2.5rem' }}></i>
                                </div>
                                <h4 className="fw-bold mb-3">For Students</h4>
                                <ul className="list-unstyled text-start">
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Create detailed profiles</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Upload resumes</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Browse internships</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Track applications</li>
                                </ul>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm">
                            <Card.Body className="text-center p-4">
                                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-4 mb-3">
                                    <i className="bi bi-building text-success" style={{ fontSize: '2.5rem' }}></i>
                                </div>
                                <h4 className="fw-bold mb-3">For Companies</h4>
                                <ul className="list-unstyled text-start">
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Post job openings</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Review applications</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Shortlist candidates</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Manage internships</li>
                                </ul>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm">
                            <Card.Body className="text-center p-4">
                                <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex p-4 mb-3">
                                    <i className="bi bi-bank text-info" style={{ fontSize: '2.5rem' }}></i>
                                </div>
                                <h4 className="fw-bold mb-3">For Colleges</h4>
                                <ul className="list-unstyled text-start">
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Manage students</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Track placements</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>View statistics</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i>Generate reports</li>
                                </ul>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

            {/* Stats Section */}
            <div className="bg-light py-5">
                <Container>
                    <Row className="text-center g-4">
                        <Col md={3}>
                            <h2 className="display-4 fw-bold text-primary">500+</h2>
                            <p className="text-muted">Active Students</p>
                        </Col>
                        <Col md={3}>
                            <h2 className="display-4 fw-bold text-success">100+</h2>
                            <p className="text-muted">Partner Companies</p>
                        </Col>
                        <Col md={3}>
                            <h2 className="display-4 fw-bold text-info">250+</h2>
                            <p className="text-muted">Internships Posted</p>
                        </Col>
                        <Col md={3}>
                            <h2 className="display-4 fw-bold text-warning">80%</h2>
                            <p className="text-muted">Placement Rate</p>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* CTA Section */}
            <Container className="py-5">
                <Card className="bg-primary text-white border-0 shadow-lg">
                    <Card.Body className="p-5 text-center">
                        <h2 className="fw-bold mb-3">Ready to Get Started?</h2>
                        <p className="lead mb-4">
                            Join thousands of students and companies already using our platform
                        </p>
                        <Button as={Link} to="/register" variant="light" size="lg" className="px-5">
                            Create Free Account
                        </Button>
                    </Card.Body>
                </Card>
            </Container>

            {/* Footer */}
            <footer className="bg-dark text-white py-4 mt-5">
                <Container>
                    <Row>
                        <Col md={6}>
                            <h5 className="fw-bold mb-3">
                                <i className="bi bi-briefcase-fill me-2"></i>
                                Internship Portal
                            </h5>
                            <p className="text-white-50">
                                Connecting talent with opportunity
                            </p>
                        </Col>
                        <Col md={6} className="text-md-end">
                            <p className="mb-0 text-white-50">
                                © 2024 Digital Internship & Placement Portal. All rights reserved.
                            </p>
                        </Col>
                    </Row>
                </Container>
            </footer>
        </div>
    );
};

export default Home;
