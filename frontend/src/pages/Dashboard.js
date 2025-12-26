import React, { useEffect, useState, useCallback } from 'react';
import { Container, Row, Col, Card, Alert } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { adminAPI, studentAPI, companyAPI } from '../services/api';
import RecommendedInternships from '../components/RecommendedInternships';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadDashboardData = useCallback(async () => {
        try {
            if (user?.userType === 'admin') {
                const data = await adminAPI.getStats();
                setStats(data);
            } else if (user?.userType === 'student') {
                const applications = await studentAPI.getApplications();
                setStats({ applications: applications.length });
            } else if (user?.userType === 'company') {
                const internships = await companyAPI.getInternships();
                setStats({ internships: internships.length });
            }
        } catch (error) {
            console.error('Error loading dashboard:', error);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        loadDashboardData();
    }, [loadDashboardData]); // Added loadDashboardData to dependency array

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h2 className="mb-4 fw-bold">
                <i className="bi bi-speedometer2 me-2"></i>
                Dashboard
            </h2>

            <Alert variant="info" className="mb-4">
                <i className="bi bi-info-circle me-2"></i>
                Welcome back, <strong>{user?.email}</strong>! You are logged in as <strong>{user?.userType}</strong>.
            </Alert>

            {user?.userType === 'admin' && stats && (
                <Row className="g-4">
                    <Col md={3}>
                        <Card className="border-0 shadow-sm h-100">
                            <Card.Body className="text-center">
                                <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                                    <i className="bi bi-people-fill text-primary" style={{ fontSize: '2rem' }}></i>
                                </div>
                                <h3 className="fw-bold mb-1">{stats.students || 0}</h3>
                                <p className="text-muted mb-0">Students</p>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3}>
                        <Card className="border-0 shadow-sm h-100">
                            <Card.Body className="text-center">
                                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                                    <i className="bi bi-building text-success" style={{ fontSize: '2rem' }}></i>
                                </div>
                                <h3 className="fw-bold mb-1">{stats.companies || 0}</h3>
                                <p className="text-muted mb-0">Companies</p>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3}>
                        <Card className="border-0 shadow-sm h-100">
                            <Card.Body className="text-center">
                                <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                                    <i className="bi bi-briefcase-fill text-info" style={{ fontSize: '2rem' }}></i>
                                </div>
                                <h3 className="fw-bold mb-1">{stats.internships || 0}</h3>
                                <p className="text-muted mb-0">Internships</p>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3}>
                        <Card className="border-0 shadow-sm h-100">
                            <Card.Body className="text-center">
                                <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                                    <i className="bi bi-file-earmark-text-fill text-warning" style={{ fontSize: '2rem' }}></i>
                                </div>
                                <h3 className="fw-bold mb-1">{stats.applications || 0}</h3>
                                <p className="text-muted mb-0">Applications</p>
                            </Card.Body>
                        </Card>
                    </Col>
                    {stats.pendingCompanies > 0 && (
                        <Col md={12}>
                            <Alert variant="warning">
                                <i className="bi bi-exclamation-triangle me-2"></i>
                                You have <strong>{stats.pendingCompanies}</strong> pending company approval(s).
                            </Alert>
                        </Col>
                    )}
                </Row>
            )}

            {user?.userType === 'student' && (
                <>
                    <Row className="g-4 mb-4">
                        <Col md={12}>
                            <Card className="border-0 shadow-sm">
                                <Card.Body className="p-4">
                                    <h4 className="fw-bold mb-3">
                                        <i className="bi bi-person-circle me-2"></i>
                                        Student Dashboard
                                    </h4>
                                    <p className="mb-3">Quick actions:</p>
                                    <div className="d-flex gap-2 flex-wrap">
                                        <a href="/profile" className="btn btn-primary">
                                            <i className="bi bi-person-fill me-2"></i>
                                            Edit Profile
                                        </a>
                                        <a href="/internships" className="btn btn-outline-primary">
                                            <i className="bi bi-search me-2"></i>
                                            Browse Internships
                                        </a>
                                        <a href="/my-applications" className="btn btn-outline-primary">
                                            <i className="bi bi-file-earmark-text me-2"></i>
                                            My Applications ({stats?.applications || 0})
                                        </a>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    {/* Recommended Internships Section */}
                    <RecommendedInternships />
                </>
            )}

            {user?.userType === 'company' && (
                <Row className="g-4">
                    <Col md={12}>
                        <Card className="border-0 shadow-sm">
                            <Card.Body className="p-4">
                                <h4 className="fw-bold mb-3">
                                    <i className="bi bi-building me-2"></i>
                                    Company Dashboard
                                </h4>
                                <p className="mb-3">Quick actions:</p>
                                <div className="d-flex gap-2 flex-wrap">
                                    <a href="/profile" className="btn btn-primary">
                                        <i className="bi bi-building me-2"></i>
                                        Company Profile
                                    </a>
                                    <a href="/post-internship" className="btn btn-success">
                                        <i className="bi bi-plus-circle me-2"></i>
                                        Post New Internship
                                    </a>
                                    <a href="/my-internships" className="btn btn-outline-primary">
                                        <i className="bi bi-briefcase me-2"></i>
                                        My Internships ({stats?.internships || 0})
                                    </a>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}

            {user?.userType === 'college' && (
                <Row className="g-4">
                    <Col md={12}>
                        <Card className="border-0 shadow-sm">
                            <Card.Body className="p-4">
                                <h4 className="fw-bold mb-3">
                                    <i className="bi bi-bank me-2"></i>
                                    College Dashboard
                                </h4>
                                <p className="mb-3">Manage your college and track student placements.</p>
                                <div className="d-flex gap-2 flex-wrap">
                                    <a href="/profile" className="btn btn-primary">
                                        <i className="bi bi-bank me-2"></i>
                                        College Profile
                                    </a>
                                    <a href="/manage-students" className="btn btn-success">
                                        <i className="bi bi-people me-2"></i>
                                        Manage Students
                                    </a>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* Placement Statistics */}
                    <Col md={12}>
                        <Card className="border-0 shadow-sm">
                            <Card.Body className="p-4">
                                <h5 className="fw-bold mb-3">
                                    <i className="bi bi-graph-up me-2"></i>
                                    Placement Overview
                                </h5>
                                <Alert variant="info">
                                    <i className="bi bi-info-circle me-2"></i>
                                    Track your students' internship applications and placement status in the{' '}
                                    <a href="/manage-students" className="alert-link">Manage Students</a> section.
                                </Alert>
                                <p className="text-muted mb-0">
                                    View detailed statistics including:
                                </p>
                                <ul className="text-muted">
                                    <li>Total students registered from your college</li>
                                    <li>Number of students placed</li>
                                    <li>Active applicants and their application count</li>
                                    <li>Students who haven't started applying</li>
                                    <li>Overall placement rate</li>
                                </ul>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}
        </Container>
    );
};

export default Dashboard;
