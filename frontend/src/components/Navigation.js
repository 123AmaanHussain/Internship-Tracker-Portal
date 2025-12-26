import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const Navigation = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold">
                    <i className="bi bi-briefcase-fill me-2"></i>
                    Internship Portal
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        {!isAuthenticated ? (
                            <>
                                <Nav.Link as={Link} to="/">Home</Nav.Link>
                                <Nav.Link as={Link} to="/internships">Browse Internships</Nav.Link>
                                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                                <Nav.Link as={Link} to="/register" className="btn btn-light text-primary ms-2">
                                    Sign Up
                                </Nav.Link>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/dashboard">
                                    <i className="bi bi-speedometer2 me-1"></i>
                                    Dashboard
                                </Nav.Link>

                                {user?.userType === 'student' && (
                                    <>
                                        <Nav.Link as={Link} to="/internships">Browse Internships</Nav.Link>
                                        <Nav.Link as={Link} to="/my-applications">My Applications</Nav.Link>
                                    </>
                                )}

                                {user?.userType === 'company' && (
                                    <>
                                        <Nav.Link as={Link} to="/post-internship">Post Internship</Nav.Link>
                                        <Nav.Link as={Link} to="/my-internships">My Internships</Nav.Link>
                                    </>
                                )}

                                {user?.userType === 'admin' && (
                                    <>
                                        <Nav.Link as={Link} to="/admin/companies">Pending Approvals</Nav.Link>
                                        <Nav.Link as={Link} to="/admin/users">Manage Users</Nav.Link>
                                    </>
                                )}

                                {user?.userType === 'college' && (
                                    <>
                                        <Nav.Link as={Link} to="/manage-students">Manage Students</Nav.Link>
                                    </>
                                )}

                                <NavDropdown title={<><i className="bi bi-person-circle me-1"></i>{user?.email}</>} id="user-dropdown">
                                    <NavDropdown.Item as={Link} to="/profile">
                                        <i className="bi bi-person me-2"></i>Profile
                                    </NavDropdown.Item>
                                    <NavDropdown.Divider />
                                    <NavDropdown.Item onClick={handleLogout}>
                                        <i className="bi bi-box-arrow-right me-2"></i>Logout
                                    </NavDropdown.Item>
                                </NavDropdown>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
