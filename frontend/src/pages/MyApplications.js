import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';
import { studentAPI } from '../services/api';

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = async () => {
        try {
            const data = await studentAPI.getApplications();
            // Ensure data is an array
            if (Array.isArray(data)) {
                setApplications(data);
            } else if (data && Array.isArray(data.applications)) {
                // Handle case where data is wrapped in an object
                setApplications(data.applications);
            } else {
                // If data is not an array, set empty array
                console.warn('Applications data is not an array:', data);
                setApplications([]);
            }
        } catch (error) {
            console.error('Error loading applications:', error);
            setApplications([]); // Set empty array on error
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'selected':
                return 'success';
            case 'shortlisted':
                return 'info';
            case 'rejected':
                return 'danger';
            default:
                return 'warning';
        }
    };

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
                <i className="bi bi-file-earmark-text me-2"></i>
                My Applications
            </h2>

            {applications.length === 0 ? (
                <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                        <i className="bi bi-inbox" style={{ fontSize: '3rem', color: '#ccc' }}></i>
                        <h4 className="mt-3">No applications yet</h4>
                        <p className="text-muted mb-4">Start applying for internships to see them here</p>
                        <Button variant="primary" href="/internships">
                            <i className="bi bi-search me-2"></i>
                            Browse Internships
                        </Button>
                    </Card.Body>
                </Card>
            ) : (
                <>
                    <Row className="g-4 mb-4">
                        <Col md={3}>
                            <Card className="border-0 shadow-sm text-center">
                                <Card.Body>
                                    <h3 className="fw-bold text-primary">{applications.length}</h3>
                                    <p className="text-muted mb-0">Total Applications</p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={3}>
                            <Card className="border-0 shadow-sm text-center">
                                <Card.Body>
                                    <h3 className="fw-bold text-warning">
                                        {applications.filter(a => a.status === 'pending').length}
                                    </h3>
                                    <p className="text-muted mb-0">Pending</p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={3}>
                            <Card className="border-0 shadow-sm text-center">
                                <Card.Body>
                                    <h3 className="fw-bold text-info">
                                        {applications.filter(a => a.status === 'shortlisted').length}
                                    </h3>
                                    <p className="text-muted mb-0">Shortlisted</p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={3}>
                            <Card className="border-0 shadow-sm text-center">
                                <Card.Body>
                                    <h3 className="fw-bold text-success">
                                        {applications.filter(a => a.status === 'selected').length}
                                    </h3>
                                    <p className="text-muted mb-0">Selected</p>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <Card className="border-0 shadow-sm">
                        <Card.Body className="p-0">
                            <Table responsive hover className="mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th>Internship Title</th>
                                        <th>Company</th>
                                        <th>Location</th>
                                        <th>Applied On</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {applications.map((app) => (
                                        <tr key={app.application_id}>
                                            <td className="fw-bold">{app.title}</td>
                                            <td>
                                                <i className="bi bi-building me-1"></i>
                                                {app.company_name}
                                            </td>
                                            <td>
                                                <i className="bi bi-geo-alt me-1"></i>
                                                {app.location}
                                            </td>
                                            <td>
                                                {new Date(app.apply_date).toLocaleDateString()}
                                            </td>
                                            <td>
                                                <Badge bg={getStatusColor(app.status)}>
                                                    {app.status}
                                                </Badge>
                                            </td>
                                            <td>
                                                <Button variant="outline-primary" size="sm">
                                                    <i className="bi bi-eye me-1"></i>
                                                    View Details
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </>
            )}
        </Container>
    );
};

export default MyApplications;
