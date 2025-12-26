# Frontend - Digital Internship & Placement Portal

A modern React-based frontend application for managing internships and placements.

## ✨ Features Implemented

### 🔐 Authentication System
- **Login Page** with demo account quick access
- **Registration Page** with tabs for:
  - Student registration (with profile fields)
  - Company registration (requires admin approval)
  - College registration
- JWT-based authentication
- Protected routes with role-based access control

### 🏠 Pages Created

#### Public Pages
- **Home** - Landing page with features, stats, and CTA
- **Login** - User authentication
- **Register** - Multi-role registration

#### Protected Pages
- **Dashboard** - Role-specific dashboard with stats and quick actions
- **Profile** - User profile management (placeholder)
- **Internships** - Browse internships (placeholder)
- **My Applications** - Student applications (placeholder)
- **Post Internship** - Company internship posting (placeholder)
- **My Internships** - Company internship management (placeholder)
- **Admin/Companies** - Pending approvals (placeholder)
- **Admin/Users** - User management (placeholder)

### 🎨 UI Components
- **Navigation** - Responsive navbar with role-based menu items
- **PrivateRoute** - Protected route wrapper with role checking
- **AuthContext** - Global authentication state management

### 🔌 API Integration
Complete API service layer (`src/services/api.js`) with endpoints for:
- Authentication (login, register)
- Student operations (profile, internships, applications)
- Company operations (profile, internships, applications)
- Admin operations (stats, approvals, user management)

## 🚀 Tech Stack

- **React** 19.1.0
- **React Router DOM** - Client-side routing
- **React Bootstrap** - UI components
- **Bootstrap** 5.x - Styling framework
- **Bootstrap Icons** - Icon library
- **Axios** - HTTP client (installed but can use fetch)

## 📁 Project Structure

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── Navigation.js          # Main navigation bar
│   │   └── PrivateRoute.js        # Protected route wrapper
│   ├── context/
│   │   └── AuthContext.js         # Authentication context
│   ├── pages/
│   │   ├── Home.js                # Landing page
│   │   ├── Login.js               # Login page
│   │   ├── Register.js            # Registration page
│   │   └── Dashboard.js           # Role-based dashboard
│   ├── services/
│   │   └── api.js                 # API service layer
│   ├── App.js                     # Main app component with routing
│   ├── App.css                    # Custom styles
│   └── index.js                   # Entry point
└── package.json
```

## 🎯 Current Status

### ✅ Completed
- [x] Project setup with Create React App
- [x] Bootstrap and React Bootstrap integration
- [x] Authentication system (login/register)
- [x] Protected routes with role-based access
- [x] Navigation component
- [x] Home page
- [x] Dashboard (role-specific)
- [x] API service layer
- [x] Context for auth state management

### 🚧 To Be Implemented
- [ ] Student profile page with resume upload
- [ ] Internship browsing and search
- [ ] Application submission and tracking
- [ ] Company internship posting form
- [ ] Company application review interface
- [ ] Admin approval interface
- [ ] College student management
- [ ] Real-time notifications (Socket.io)
- [ ] File upload handling
- [ ] Advanced filtering and search
- [ ] Reports and analytics

## 🔑 Demo Accounts

Use these credentials to test different user roles:

| Role | Email | Password |
|------|-------|----------|
| Student | demo.student@example.com | demostudent123 |
| Company | demo.company@example.com | democompany123 |
| Admin | admin@example.com | admin123 |

## 🌐 API Endpoints

The frontend connects to the backend at `http://localhost:5000/api`

### Authentication
- POST `/auth/login` - User login
- POST `/auth/register` - User registration

### Student
- GET `/students/profile` - Get student profile
- POST `/students/profile` - Update profile (with resume upload)
- GET `/students/internships` - Browse internships
- POST `/students/apply/:id` - Apply for internship
- GET `/students/applications` - Get my applications

### Company
- GET `/companies/profile` - Get company profile
- POST `/companies/profile` - Update profile
- POST `/companies/internships` - Create internship
- GET `/companies/internships` - Get my internships
- GET `/companies/internships/:id/applications` - Get applications
- PUT `/companies/applications/:id/status` - Update application status

### Admin
- GET `/admin/stats` - Dashboard statistics
- GET `/admin/pending-companies` - Pending approvals
- PUT `/admin/approve-company/:id` - Approve company
- DELETE `/admin/reject-company/:id` - Reject company
- GET `/admin/users` - Get all users

## 🎨 Design Features

- **Modern UI** with Bootstrap 5
- **Responsive design** for all screen sizes
- **Role-based navigation** showing relevant menu items
- **Professional color scheme** with primary blue theme
- **Smooth animations** and hover effects
- **Icon integration** with Bootstrap Icons
- **Card-based layouts** for better content organization

## 🔧 Development

The frontend is already running on **http://localhost:3000**

To restart:
```bash
cd frontend
npm start
```

## 📝 Next Steps

1. **Implement remaining pages** - Complete the placeholder pages
2. **Add form validation** - Client-side validation for all forms
3. **Implement file uploads** - Resume and logo uploads
4. **Add Socket.io** - Real-time notifications
5. **Error handling** - Better error messages and handling
6. **Loading states** - Improve loading indicators
7. **Pagination** - For lists with many items
8. **Search and filters** - Advanced filtering options

## 🐛 Known Issues

- None currently - fresh implementation

## 📄 License

MIT License
