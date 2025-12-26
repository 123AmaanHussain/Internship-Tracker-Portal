import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navigation from './components/Navigation';
import PrivateRoute from './components/PrivateRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Internships from './pages/Internships';
import MyApplications from './pages/MyApplications';
import PostInternship from './pages/PostInternship';
import MyInternships from './pages/MyInternships';
import PendingCompanies from './pages/PendingCompanies';
import Profile from './pages/Profile';
import ManageStudents from './pages/ManageStudents';

// Import Bootstrap CSS and Icons
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navigation />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />

            {/* Student Routes */}
            <Route
              path="/internships"
              element={
                <PrivateRoute allowedRoles={['student', 'admin']}>
                  <Internships />
                </PrivateRoute>
              }
            />
            <Route
              path="/my-applications"
              element={
                <PrivateRoute allowedRoles={['student']}>
                  <MyApplications />
                </PrivateRoute>
              }
            />

            {/* Company Routes */}
            <Route
              path="/post-internship"
              element={
                <PrivateRoute allowedRoles={['company']}>
                  <PostInternship />
                </PrivateRoute>
              }
            />
            <Route
              path="/my-internships"
              element={
                <PrivateRoute allowedRoles={['company']}>
                  <MyInternships />
                </PrivateRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/companies"
              element={
                <PrivateRoute allowedRoles={['admin']}>
                  <PendingCompanies />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <PrivateRoute allowedRoles={['admin']}>
                  <div className="container py-5">
                    <h2>Manage Users</h2>
                    <p>User management will appear here</p>
                  </div>
                </PrivateRoute>
              }
            />

            {/* College Routes */}
            <Route
              path="/manage-students"
              element={
                <PrivateRoute allowedRoles={['college']}>
                  <ManageStudents />
                </PrivateRoute>
              }
            />

            {/* Profile Route (All authenticated users) */}
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />

            {/* 404 Route */}
            <Route
              path="*"
              element={
                <div className="container py-5 text-center">
                  <h1 className="display-1">404</h1>
                  <p className="lead">Page not found</p>
                  <a href="/" className="btn btn-primary">Go Home</a>
                </div>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
