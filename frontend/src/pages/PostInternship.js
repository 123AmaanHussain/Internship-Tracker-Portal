import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { companyAPI } from '../services/api';

const PostInternship = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        requirements: '',
        location: '',
        stipend: '',
        duration: '',
        applicationDeadline: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const response = await companyAPI.createInternship(formData);

            if (response.message) {
                setSuccess('Internship posted successfully!');
                setTimeout(() => {
                    navigate('/my-internships');
                }, 2000);
            } else {
                setError(response.message || 'Failed to post internship');
            }
        } catch (err) {
            setError('An error occurred while posting the internship');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={10} lg={8}>
                    <Card className="border-0 shadow-lg">
                        <Card.Body className="p-5">
                            <h2 className="mb-4 fw-bold">
                                <i className="bi bi-plus-circle me-2"></i>
                                Post New Internship
                            </h2>

                            {error && <Alert variant="danger">{error}</Alert>}
                            {success && <Alert variant="success">{success}</Alert>}

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Internship Title *</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g., Software Development Intern"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Description *</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={4}
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Describe the internship role, responsibilities, and what the intern will learn..."
                                        required
                                    />
                                    <Form.Text className="text-muted">
                                        Provide a detailed description to attract the right candidates
                                    </Form.Text>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Requirements *</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        name="requirements"
                                        value={formData.requirements}
                                        onChange={handleChange}
                                        placeholder="List the required skills, qualifications, and experience..."
                                        required
                                    />
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Location *</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="location"
                                                value={formData.location}
                                                onChange={handleChange}
                                                placeholder="e.g., Bangalore, Karnataka or Remote"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Duration *</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="duration"
                                                value={formData.duration}
                                                onChange={handleChange}
                                                placeholder="e.g., 3 months, 6 months"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Stipend (₹ per month)</Form.Label>
                                            <Form.Control
                                                type="number"
                                                name="stipend"
                                                value={formData.stipend}
                                                onChange={handleChange}
                                                placeholder="e.g., 15000"
                                            />
                                            <Form.Text className="text-muted">
                                                Leave empty if unpaid
                                            </Form.Text>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Application Deadline *</Form.Label>
                                            <Form.Control
                                                type="date"
                                                name="applicationDeadline"
                                                value={formData.applicationDeadline}
                                                onChange={handleChange}
                                                min={new Date().toISOString().split('T')[0]}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Alert variant="info" className="small">
                                    <i className="bi bi-info-circle me-2"></i>
                                    <strong>Note:</strong> Once posted, students will be able to view and apply for this internship.
                                    You can review applications from your dashboard.
                                </Alert>

                                <div className="d-flex gap-2">
                                    <Button
                                        variant="primary"
                                        type="submit"
                                        className="px-4"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Posting...
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-check-circle me-2"></i>
                                                Post Internship
                                            </>
                                        )}
                                    </Button>
                                    <Button
                                        variant="outline-secondary"
                                        onClick={() => navigate('/dashboard')}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default PostInternship;
