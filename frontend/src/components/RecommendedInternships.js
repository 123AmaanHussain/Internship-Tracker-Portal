import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { internshipsAPI } from '../services/api';

const RecommendedInternships = () => {
    const [internships, setInternships] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        loadRecommendedInternships();
    }, []);

    const loadRecommendedInternships = async () => {
        try {
            const data = await internshipsAPI.getAll();
            // Get the latest 6 internships
            const latest = data.slice(0, 6);
            setInternships(latest);
        } catch (error) {
            console.error('Error loading recommended internships:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center py-3">
                <div className="spinner-border spinner-border-sm text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (internships.length === 0) {
        return null;
    }

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">
                    <i className="bi bi-star-fill text-warning me-2"></i>
                    Recommended Internships
                </h5>
                <Button variant="link" onClick={() => navigate('/internships')}>
                    View All <i className="bi bi-arrow-right ms-1"></i>
                </Button>
            </div>

            <Row className="g-3">
                {internships.map((internship) => (
                    <Col md={6} lg={4} key={internship.internship_id}>
                        <Card className="h-100 border-0 shadow-sm">
                            <Card.Body>
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <h6 className="fw-bold mb-0" style={{ fontSize: '0.95rem' }}>
                                        {internship.title}
                                    </h6>
                                    <Badge bg={internship.status === 'open' ? 'success' : 'secondary'} className="ms-2">
                                        {internship.status}
                                    </Badge>
                                </div>

                                <p className="text-primary small mb-1">
                                    <i className="bi bi-building me-1"></i>
                                    {internship.company_name}
                                </p>

                                <p className="text-muted small mb-2">
                                    <i className="bi bi-geo-alt me-1"></i>
                                    {internship.location}
                                </p>

                                {internship.stipend && (
                                    <p className="text-success small mb-2">
                                        <i className="bi bi-currency-dollar me-1"></i>
                                        ₹{internship.stipend}/month
                                    </p>
                                )}

                                <p className="small text-muted mb-2" style={{
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden',
                                    fontSize: '0.85rem'
                                }}>
                                    {internship.description}
                                </p>

                                <Button
                                    variant="primary"
                                    size="sm"
                                    className="w-100"
                                    onClick={() => navigate('/internships')}
                                >
                                    <i className="bi bi-eye me-1"></i>
                                    View Details
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </>
    );
};

export default RecommendedInternships;
