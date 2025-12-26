import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { internshipsAPI, studentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Internships = () => {
    const [internships, setInternships] = useState([]);
    const [filteredInternships, setFilteredInternships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [locationFilter, setLocationFilter] = useState('');
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        loadInternships();
    }, []);

    useEffect(() => {
        filterInternships();
    }, [searchTerm, locationFilter, internships]);

    const loadInternships = async () => {
        try {
            const data = await internshipsAPI.getAll();
            // Ensure data is an array
            const internshipsArray = Array.isArray(data) ? data : [];
            setInternships(internshipsArray);
            setFilteredInternships(internshipsArray);
        } catch (error) {
            console.error('Error loading internships:', error);
            setInternships([]);
            setFilteredInternships([]);
        } finally {
            setLoading(false);
        }
    };

    const filterInternships = () => {
        let filtered = internships;

        if (searchTerm) {
            filtered = filtered.filter(
                (internship) =>
                    internship.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    internship.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    internship.company_name?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (locationFilter) {
            filtered = filtered.filter((internship) =>
                internship.location?.toLowerCase().includes(locationFilter.toLowerCase())
            );
        }

        setFilteredInternships(filtered);
    };

    const handleApply = async (internshipId) => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        if (user?.userType !== 'student') {
            alert('Only students can apply for internships');
            return;
        }

        try {
            const response = await studentAPI.applyForInternship(internshipId);
            if (response.message) {
                alert(response.message);
                loadInternships();
            }
        } catch (error) {
            alert('Failed to apply for internship');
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
                <i className="bi bi-briefcase-fill me-2"></i>
                Browse Internships
            </h2>

            {/* Search and Filter */}
            <Card className="mb-4 border-0 shadow-sm">
                <Card.Body>
                    <Row className="g-3">
                        <Col md={6}>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="bi bi-search"></i>
                                </InputGroup.Text>
                                <Form.Control
                                    placeholder="Search by title, company, or description..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </InputGroup>
                        </Col>
                        <Col md={4}>
                            <InputGroup>
                                <InputGroup.Text>
                                    <i className="bi bi-geo-alt"></i>
                                </InputGroup.Text>
                                <Form.Control
                                    placeholder="Filter by location..."
                                    value={locationFilter}
                                    onChange={(e) => setLocationFilter(e.target.value)}
                                />
                            </InputGroup>
                        </Col>
                        <Col md={2}>
                            <Button
                                variant="outline-secondary"
                                className="w-100"
                                onClick={() => {
                                    setSearchTerm('');
                                    setLocationFilter('');
                                }}
                            >
                                Clear Filters
                            </Button>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>

            {/* Results Count */}
            <p className="text-muted mb-3">
                Showing {filteredInternships.length} internship{filteredInternships.length !== 1 ? 's' : ''}
            </p>

            {/* Internship Listings */}
            {filteredInternships.length === 0 ? (
                <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                        <i className="bi bi-inbox" style={{ fontSize: '3rem', color: '#ccc' }}></i>
                        <h4 className="mt-3">No internships found</h4>
                        <p className="text-muted">Try adjusting your search filters</p>
                    </Card.Body>
                </Card>
            ) : (
                <Row className="g-4">
                    {filteredInternships.map((internship) => (
                        <Col md={6} lg={4} key={internship.internship_id}>
                            <Card className="h-100 border-0 shadow-sm">
                                <Card.Body>
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <h5 className="fw-bold mb-0">{internship.title}</h5>
                                        <Badge bg={internship.status === 'open' ? 'success' : 'secondary'}>
                                            {internship.status}
                                        </Badge>
                                    </div>

                                    <p className="text-primary mb-2">
                                        <i className="bi bi-building me-2"></i>
                                        {internship.company_name}
                                    </p>

                                    <p className="text-muted small mb-2">
                                        <i className="bi bi-geo-alt me-2"></i>
                                        {internship.location}
                                    </p>

                                    <p className="text-muted small mb-2">
                                        <i className="bi bi-clock me-2"></i>
                                        Duration: {internship.duration}
                                    </p>

                                    {internship.stipend && (
                                        <p className="text-success small mb-2">
                                            <i className="bi bi-currency-dollar me-2"></i>
                                            Stipend: ₹{internship.stipend}
                                        </p>
                                    )}

                                    <p className="small mb-3" style={{
                                        display: '-webkit-box',
                                        WebkitLineClamp: 3,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden'
                                    }}>
                                        {internship.description}
                                    </p>

                                    <div className="d-flex gap-2">
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            className="flex-grow-1"
                                            onClick={() => handleApply(internship.internship_id)}
                                            disabled={internship.status !== 'open'}
                                        >
                                            <i className="bi bi-send me-2"></i>
                                            Apply Now
                                        </Button>
                                        <Button variant="outline-primary" size="sm">
                                            <i className="bi bi-eye"></i>
                                        </Button>
                                    </div>

                                    {internship.application_deadline && (
                                        <p className="text-muted small mt-2 mb-0">
                                            <i className="bi bi-calendar-event me-2"></i>
                                            Deadline: {new Date(internship.application_deadline).toLocaleDateString()}
                                        </p>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
};

export default Internships;
