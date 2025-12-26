import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { studentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        college: '',
        degree: '',
        graduationYear: '',
        phone: '',
        skills: '',
    });
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (user?.userType === 'student') {
            loadProfile();
        } else {
            setLoading(false);
        }
    }, [user]);

    const loadProfile = async () => {
        try {
            const data = await studentAPI.getProfile();
            setProfile(data);
            setFormData({
                firstName: data.first_name || '',
                lastName: data.last_name || '',
                college: data.college || '',
                degree: data.degree || '',
                graduationYear: data.graduation_year || '',
                phone: data.phone || '',
                skills: data.skills || '',
            });
        } catch (error) {
            console.error('Error loading profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setResume(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });
            if (resume) {
                data.append('resume', resume);
            }

            const response = await studentAPI.updateProfile(data);
            setMessage('Profile updated successfully!');
            loadProfile();
        } catch (error) {
            setMessage('Failed to update profile');
        } finally {
            setSaving(false);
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

    if (user?.userType !== 'student') {
        return (
            <Container className="py-5">
                <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                        <h4>Profile Management</h4>
                        <p className="text-muted">
                            Profile management for {user?.userType} is coming soon!
                        </p>
                    </Card.Body>
                </Card>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={10} lg={8}>
                    <Card className="border-0 shadow-lg">
                        <Card.Body className="p-5">
                            <h2 className="mb-4 fw-bold">
                                <i className="bi bi-person-circle me-2"></i>
                                Student Profile
                            </h2>

                            {message && (
                                <Alert variant={message.includes('success') ? 'success' : 'danger'}>
                                    {message}
                                </Alert>
                            )}

                            <Form onSubmit={handleSubmit}>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>First Name *</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Last Name *</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        value={user?.email}
                                        disabled
                                    />
                                    <Form.Text className="text-muted">
                                        Email cannot be changed
                                    </Form.Text>
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>College *</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="college"
                                                value={formData.college}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Phone</Form.Label>
                                            <Form.Control
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+91 1234567890"
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Degree *</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="degree"
                                                value={formData.degree}
                                                onChange={handleChange}
                                                placeholder="e.g., B.Tech Computer Science"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Graduation Year *</Form.Label>
                                            <Form.Control
                                                type="number"
                                                name="graduationYear"
                                                value={formData.graduationYear}
                                                onChange={handleChange}
                                                min="2020"
                                                max="2030"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label>Skills</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        name="skills"
                                        value={formData.skills}
                                        onChange={handleChange}
                                        placeholder="e.g., Python, Java, React, Machine Learning"
                                    />
                                    <Form.Text className="text-muted">
                                        Separate skills with commas
                                    </Form.Text>
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Resume (PDF)</Form.Label>
                                    <Form.Control
                                        type="file"
                                        accept=".pdf"
                                        onChange={handleFileChange}
                                    />
                                    {profile?.resume_url && (
                                        <Form.Text className="text-muted">
                                            Current resume:{' '}
                                            <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
                                                View Resume
                                            </a>
                                        </Form.Text>
                                    )}
                                </Form.Group>

                                <Button
                                    variant="primary"
                                    type="submit"
                                    className="px-4"
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-save me-2"></i>
                                            Save Profile
                                        </>
                                    )}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Profile;
