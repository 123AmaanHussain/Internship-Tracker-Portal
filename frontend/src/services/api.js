const API_URL = 'http://localhost:5000/api';

// Get auth token from localStorage
const getAuthToken = () => {
    return localStorage.getItem('token');
};

// Get auth headers
const getAuthHeaders = () => {
    const token = getAuthToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
};

// Auth API
export const authAPI = {
    login: async (email, password) => {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        return response.json();
    },

    register: async (userData) => {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
        });
        return response.json();
    },
};

// Student API
export const studentAPI = {
    getProfile: async () => {
        const response = await fetch(`${API_URL}/students/profile`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    updateProfile: async (formData) => {
        const response = await fetch(`${API_URL}/students/profile`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: formData, // FormData for file upload
        });
        return response.json();
    },

    getInternships: async () => {
        const response = await fetch(`${API_URL}/students/internships`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    applyForInternship: async (internshipId) => {
        const response = await fetch(`${API_URL}/students/apply/${internshipId}`, {
            method: 'POST',
            headers: { ...getAuthHeaders(), 'Content-Type': 'application/json' },
        });
        return response.json();
    },

    getApplications: async () => {
        const response = await fetch(`${API_URL}/students/applications`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },
};

// Company API
export const companyAPI = {
    getProfile: async () => {
        const response = await fetch(`${API_URL}/companies/profile`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    updateProfile: async (profileData) => {
        const response = await fetch(`${API_URL}/companies/profile`, {
            method: 'POST',
            headers: { ...getAuthHeaders(), 'Content-Type': 'application/json' },
            body: JSON.stringify(profileData),
        });
        return response.json();
    },

    createInternship: async (internshipData) => {
        const response = await fetch(`${API_URL}/companies/internships`, {
            method: 'POST',
            headers: { ...getAuthHeaders(), 'Content-Type': 'application/json' },
            body: JSON.stringify(internshipData),
        });
        return response.json();
    },

    getInternships: async () => {
        const response = await fetch(`${API_URL}/companies/internships`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    getApplications: async (internshipId) => {
        const response = await fetch(`${API_URL}/companies/internships/${internshipId}/applications`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    updateApplicationStatus: async (applicationId, status) => {
        const response = await fetch(`${API_URL}/companies/applications/${applicationId}/status`, {
            method: 'PUT',
            headers: { ...getAuthHeaders(), 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });
        return response.json();
    },
};

// College API
export const collegeAPI = {
    getProfile: async () => {
        const response = await fetch(`${API_URL}/colleges/profile`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    getStudents: async () => {
        const response = await fetch(`${API_URL}/colleges/students`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    getPlacementStats: async () => {
        const response = await fetch(`${API_URL}/colleges/stats`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },
};

// Admin API
export const adminAPI = {
    getStats: async () => {
        const response = await fetch(`${API_URL}/admin/stats`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    getPendingCompanies: async () => {
        const response = await fetch(`${API_URL}/admin/pending-companies`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    approveCompany: async (companyId) => {
        const response = await fetch(`${API_URL}/admin/approve-company/${companyId}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    rejectCompany: async (companyId) => {
        const response = await fetch(`${API_URL}/admin/reject-company/${companyId}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });
        return response.json();
    },

    getAllUsers: async () => {
        const response = await fetch(`${API_URL}/admin/users`, {
            headers: getAuthHeaders(),
        });
        return response.json();
    },
};

// Internships API (public)
export const internshipsAPI = {
    getAll: async () => {
        const response = await fetch(`${API_URL}/internships`);
        return response.json();
    },

    getById: async (id) => {
        const response = await fetch(`${API_URL}/internships/${id}`);
        return response.json();
    },
};
