import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Alert } from 'react-bootstrap';
import { adminAPI } from '../services/api';

const PendingCompanies = () => {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadPendingCompanies();
    }, []);

    const loadPendingCompanies = async () => {
        try {
            const data = await adminAPI.getPendingCompanies();
            setCompanies(data);
        } catch (error) {
            console.error('Error loading pending companies:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (companyId) => {
        if (!window.confirm('Are you sure you want to approve this company?')) {
            return;
        }

        try {
            await adminAPI.approveCompany(companyId);
            setMessage('Company approved successfully!');
            loadPendingCompanies();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            alert('Failed to approve company');
        }
    };

    const handleReject = async (companyId) => {
        if (!window.confirm('Are you sure you want to reject this company? This action cannot be undone.')) {
            return;
        }

        try {
            await adminAPI.rejectCompany(companyId);
            setMessage('Company rejected and removed successfully!');
            loadPendingCompanies();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            alert('Failed to reject company');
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
                <i className="bi bi-clock-history me-2"></i>
                Pending Company Approvals
            </h2>

            {message && <Alert variant="success">{message}</Alert>}

            {companies.length === 0 ? (
                <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                        <i className="bi bi-check-circle" style={{ fontSize: '3rem', color: '#28a745' }}></i>
                        <h4 className="mt-3">All caught up!</h4>
                        <p className="text-muted">No pending company approvals at the moment</p>
                    </Card.Body>
                </Card>
            ) : (
                <>
                    <Alert variant="info">
                        <i className="bi bi-info-circle me-2"></i>
                        You have <strong>{companies.length}</strong> pending company approval(s)
                    </Alert>

                    <Row className="g-4">
                        {companies.map((company) => (
                            <Col md={6} key={company.profile_id}>
                                <Card className="border-0 shadow-sm h-100">
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <div>
                                                <h5 className="fw-bold mb-1">{company.company_name}</h5>
                                                <p className="text-muted small mb-0">
                                                    <i className="bi bi-envelope me-1"></i>
                                                    {company.email}
                                                </p>
                                            </div>
                                            <Badge bg="warning" text="dark">Pending</Badge>
                                        </div>

                                        <div className="mb-3">
                                            <p className="mb-2">
                                                <strong>Industry:</strong> {company.industry}
                                            </p>
                                            <p className="mb-2">
                                                <strong>Location:</strong> {company.location || 'Not specified'}
                                            </p>
                                            {company.website && (
                                                <p className="mb-2">
                                                    <strong>Website:</strong>{' '}
                                                    <a href={company.website} target="_blank" rel="noopener noreferrer">
                                                        {company.website}
                                                    </a>
                                                </p>
                                            )}
                                            <p className="mb-2">
                                                <strong>Description:</strong>
                                            </p>
                                            <p className="text-muted small">{company.description}</p>
                                            <p className="text-muted small mb-0">
                                                <i className="bi bi-calendar me-1"></i>
                                                Registered: {new Date(company.created_at).toLocaleDateString()}
                                            </p>
                                        </div>

                                        <div className="d-flex gap-2">
                                            <Button
                                                variant="success"
                                                className="flex-grow-1"
                                                onClick={() => handleApprove(company.profile_id)}
                                            >
                                                <i className="bi bi-check-circle me-2"></i>
                                                Approve
                                            </Button>
                                            <Button
                                                variant="danger"
                                                className="flex-grow-1"
                                                onClick={() => handleReject(company.profile_id)}
                                            >
                                                <i className="bi bi-x-circle me-2"></i>
                                                Reject
                                            </Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </>
            )}
        </Container>
    );
};

export default PendingCompanies;
