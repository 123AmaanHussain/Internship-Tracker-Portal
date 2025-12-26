import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Modal } from 'react-bootstrap';
import { companyAPI } from '../services/api';

const MyInternships = () => {
    const [internships, setInternships] = useState([]);
    const [selectedInternship, setSelectedInternship] = useState(null);
    const [applications, setApplications] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadInternships();
    }, []);

    const loadInternships = async () => {
        try {
            const data = await companyAPI.getInternships();
            const internshipsArray = Array.isArray(data) ? data : [];
            setInternships(internshipsArray);
        } catch (error) {
            console.error('Error loading internships:', error);
            setInternships([]);
        } finally {
            setLoading(false);
        }
    };

    const viewApplications = async (internship) => {
        try {
            const data = await companyAPI.getApplications(internship.internship_id);
            const applicationsArray = Array.isArray(data) ? data : [];
            setApplications(applicationsArray);
            setSelectedInternship(internship);
            setShowModal(true);
        } catch (error) {
            console.error('Error loading applications:', error);
            setApplications([]);
        }
    };

    const updateApplicationStatus = async (applicationId, status) => {
        try {
            await companyAPI.updateApplicationStatus(applicationId, status);
            alert(`Application ${status} successfully`);
            viewApplications(selectedInternship);
        } catch (error) {
            alert('Failed to update application status');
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
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">
                    <i className="bi bi-briefcase me-2"></i>
                    My Internships
                </h2>
                <Button variant="primary" href="/post-internship">
                    <i className="bi bi-plus-circle me-2"></i>
                    Post New Internship
                </Button>
            </div>

            {internships.length === 0 ? (
                <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                        <i className="bi bi-inbox" style={{ fontSize: '3rem', color: '#ccc' }}></i>
                        <h4 className="mt-3">No internships posted yet</h4>
                        <p className="text-muted mb-4">Start by posting your first internship opportunity</p>
                        <Button variant="primary" href="/post-internship">
                            <i className="bi bi-plus-circle me-2"></i>
                            Post Internship
                        </Button>
                    </Card.Body>
                </Card>
            ) : (
                <Card className="border-0 shadow-sm">
                    <Card.Body className="p-0">
                        <Table responsive hover className="mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th>Title</th>
                                    <th>Location</th>
                                    <th>Duration</th>
                                    <th>Stipend</th>
                                    <th>Deadline</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {internships.map((internship) => (
                                    <tr key={internship.internship_id}>
                                        <td className="fw-bold">{internship.title}</td>
                                        <td>
                                            <i className="bi bi-geo-alt me-1"></i>
                                            {internship.location}
                                        </td>
                                        <td>{internship.duration}</td>
                                        <td>
                                            {internship.stipend ? `₹${internship.stipend}` : 'Unpaid'}
                                        </td>
                                        <td>
                                            {new Date(internship.application_deadline).toLocaleDateString()}
                                        </td>
                                        <td>
                                            <Badge bg={internship.status === 'open' ? 'success' : 'secondary'}>
                                                {internship.status}
                                            </Badge>
                                        </td>
                                        <td>
                                            <Button
                                                variant="outline-primary"
                                                size="sm"
                                                onClick={() => viewApplications(internship)}
                                            >
                                                <i className="bi bi-people me-1"></i>
                                                View Applications
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Card.Body>
                </Card>
            )}

            {/* Applications Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>
                        Applications for: {selectedInternship?.title}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {applications.length === 0 ? (
                        <div className="text-center py-4">
                            <i className="bi bi-inbox" style={{ fontSize: '2rem', color: '#ccc' }}></i>
                            <p className="text-muted mt-2">No applications yet</p>
                        </div>
                    ) : (
                        <Table responsive hover>
                            <thead>
                                <tr>
                                    <th>Student Name</th>
                                    <th>Email</th>
                                    <th>College</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.map((app) => (
                                    <tr key={app.application_id}>
                                        <td>{app.first_name} {app.last_name}</td>
                                        <td>{app.email}</td>
                                        <td>{app.college}</td>
                                        <td>
                                            <Badge
                                                bg={
                                                    app.status === 'selected' ? 'success' :
                                                        app.status === 'shortlisted' ? 'info' :
                                                            app.status === 'rejected' ? 'danger' : 'warning'
                                                }
                                            >
                                                {app.status}
                                            </Badge>
                                        </td>
                                        <td>
                                            <div className="btn-group btn-group-sm">
                                                <Button
                                                    variant="success"
                                                    size="sm"
                                                    onClick={() => updateApplicationStatus(app.application_id, 'shortlisted')}
                                                    disabled={app.status === 'selected'}
                                                >
                                                    Shortlist
                                                </Button>
                                                <Button
                                                    variant="primary"
                                                    size="sm"
                                                    onClick={() => updateApplicationStatus(app.application_id, 'selected')}
                                                    disabled={app.status === 'selected'}
                                                >
                                                    Select
                                                </Button>
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => updateApplicationStatus(app.application_id, 'rejected')}
                                                    disabled={app.status === 'selected'}
                                                >
                                                    Reject
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    )}
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default MyInternships;
