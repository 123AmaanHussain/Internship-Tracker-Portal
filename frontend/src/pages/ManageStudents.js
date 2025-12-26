import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Form, InputGroup, Alert } from 'react-bootstrap';
import { collegeAPI } from '../services/api';

const ManageStudents = () => {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        placed: 0,
        applying: 0,
        notStarted: 0
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStudents();
    }, []);

    useEffect(() => {
        filterStudents();
    }, [searchTerm, students]);

    const loadStudents = async () => {
        try {
            const data = await collegeAPI.getStudents();
            setStudents(data);
            calculateStats(data);
        } catch (error) {
            console.error('Error loading students:', error);
        } finally {
            setLoading(false);
        }
    };

    const calculateStats = (studentData) => {
        const total = studentData.length;
        const placed = studentData.filter(s => s.placement_status === 'placed').length;
        const applying = studentData.filter(s => s.application_count > 0 && s.placement_status !== 'placed').length;
        const notStarted = studentData.filter(s => s.application_count === 0).length;

        setStats({ total, placed, applying, notStarted });
    };

    const filterStudents = () => {
        if (!searchTerm) {
            setFilteredStudents(students);
            return;
        }

        const filtered = students.filter(student =>
            student.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.degree?.toLowerCase().includes(searchTerm.toLowerCase())
        );

        setFilteredStudents(filtered);
    };

    const getStatusBadge = (student) => {
        if (student.placement_status === 'placed') {
            return <Badge bg="success">Placed</Badge>;
        } else if (student.application_count > 0) {
            return <Badge bg="info">Applying ({student.application_count})</Badge>;
        } else {
            return <Badge bg="secondary">Not Started</Badge>;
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
                <i className="bi bi-people me-2"></i>
                Manage Students
            </h2>

            {/* Statistics Cards */}
            <Row className="g-4 mb-4">
                <Col md={3}>
                    <Card className="border-0 shadow-sm text-center">
                        <Card.Body>
                            <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-2">
                                <i className="bi bi-people-fill text-primary" style={{ fontSize: '1.5rem' }}></i>
                            </div>
                            <h3 className="fw-bold mb-1">{stats.total}</h3>
                            <p className="text-muted mb-0 small">Total Students</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="border-0 shadow-sm text-center">
                        <Card.Body>
                            <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-3 mb-2">
                                <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '1.5rem' }}></i>
                            </div>
                            <h3 className="fw-bold mb-1">{stats.placed}</h3>
                            <p className="text-muted mb-0 small">Placed</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="border-0 shadow-sm text-center">
                        <Card.Body>
                            <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex p-3 mb-2">
                                <i className="bi bi-send-fill text-info" style={{ fontSize: '1.5rem' }}></i>
                            </div>
                            <h3 className="fw-bold mb-1">{stats.applying}</h3>
                            <p className="text-muted mb-0 small">Applying</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="border-0 shadow-sm text-center">
                        <Card.Body>
                            <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex p-3 mb-2">
                                <i className="bi bi-hourglass-split text-warning" style={{ fontSize: '1.5rem' }}></i>
                            </div>
                            <h3 className="fw-bold mb-1">{stats.notStarted}</h3>
                            <p className="text-muted mb-0 small">Not Started</p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Placement Rate Alert */}
            {stats.total > 0 && (
                <Alert variant="info" className="mb-4">
                    <i className="bi bi-graph-up me-2"></i>
                    <strong>Placement Rate:</strong> {((stats.placed / stats.total) * 100).toFixed(1)}%
                    {' | '}
                    <strong>Active Applicants:</strong> {((stats.applying / stats.total) * 100).toFixed(1)}%
                </Alert>
            )}

            {/* Search Bar */}
            <Card className="mb-4 border-0 shadow-sm">
                <Card.Body>
                    <InputGroup>
                        <InputGroup.Text>
                            <i className="bi bi-search"></i>
                        </InputGroup.Text>
                        <Form.Control
                            placeholder="Search students by name, email, or degree..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </InputGroup>
                </Card.Body>
            </Card>

            {/* Students Table */}
            {filteredStudents.length === 0 ? (
                <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                        <i className="bi bi-inbox" style={{ fontSize: '3rem', color: '#ccc' }}></i>
                        <h4 className="mt-3">No students found</h4>
                        <p className="text-muted">
                            {searchTerm ? 'Try adjusting your search' : 'No students registered from your college yet'}
                        </p>
                    </Card.Body>
                </Card>
            ) : (
                <Card className="border-0 shadow-sm">
                    <Card.Body className="p-0">
                        <Table responsive hover className="mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th>Student Name</th>
                                    <th>Email</th>
                                    <th>Degree</th>
                                    <th>Graduation Year</th>
                                    <th>Applications</th>
                                    <th>Status</th>
                                    <th>Internship Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.map((student) => (
                                    <tr key={student.profile_id}>
                                        <td className="fw-bold">
                                            {student.first_name} {student.last_name}
                                        </td>
                                        <td>{student.email}</td>
                                        <td>{student.degree || 'N/A'}</td>
                                        <td>{student.graduation_year || 'N/A'}</td>
                                        <td>
                                            <Badge bg="primary">{student.application_count || 0}</Badge>
                                        </td>
                                        <td>{getStatusBadge(student)}</td>
                                        <td>
                                            {student.placement_status === 'placed' ? (
                                                <div className="small">
                                                    <div className="text-success fw-bold">
                                                        <i className="bi bi-building me-1"></i>
                                                        {student.company_name}
                                                    </div>
                                                    <div className="text-muted">
                                                        {student.internship_title}
                                                    </div>
                                                </div>
                                            ) : student.application_count > 0 ? (
                                                <div className="small text-muted">
                                                    {student.application_count} application(s) pending
                                                </div>
                                            ) : (
                                                <span className="text-muted small">No applications yet</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Card.Body>
                </Card>
            )}

            {/* Summary Footer */}
            <Card className="mt-4 border-0 bg-light">
                <Card.Body>
                    <Row className="text-center">
                        <Col md={4}>
                            <p className="mb-0 text-muted small">
                                Showing {filteredStudents.length} of {students.length} students
                            </p>
                        </Col>
                        <Col md={4}>
                            <p className="mb-0 text-muted small">
                                <strong>{stats.placed}</strong> students successfully placed
                            </p>
                        </Col>
                        <Col md={4}>
                            <p className="mb-0 text-muted small">
                                <strong>{stats.applying}</strong> students actively applying
                            </p>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default ManageStudents;
