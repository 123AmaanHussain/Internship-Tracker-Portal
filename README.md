# Digital Internship & Placement Portal

A comprehensive full-stack web application for managing internships and placements, connecting students, companies, and colleges.

## 🚀 Features

### For Students
- Create and manage profile with resume upload
- Browse and search internships
- Apply for internships with one click
- Track application status (Pending/Shortlisted/Selected/Rejected)
- View recommended internships on dashboard

### For Companies
- Post internship opportunities
- Manage posted internships
- Review student applications
- Shortlist, select, or reject candidates
- View applicant details and resumes

### For Colleges
- Track students from their institution
- View placement statistics and rates
- Monitor student application activity
- See which students are placed and where

### For Admins
- Dashboard with system statistics
- Approve/reject company registrations
- Manage all users
- Monitor platform activity

## 🛠️ Technology Stack

### Frontend
- React.js 19.1.0
- React Router DOM (routing)
- React Bootstrap (UI components)
- Bootstrap 5 (styling)
- Bootstrap Icons
- Axios (HTTP client)

### Backend
- Node.js with Express.js
- MySQL (database)
- JWT (authentication)
- Bcrypt (password hashing)
- Multer (file uploads)
- Socket.io (real-time features)

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn

## 🔧 Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd "DMBS mini project"
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in the `backend` directory:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=internship_portal

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

PORT=5000
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Database Setup

Create the MySQL database:
```sql
CREATE DATABASE internship_portal;
```

Then run the database schema script (if available) or let the application create tables automatically.

### 5. Setup Demo Accounts (Optional)
```bash
node setup-demo-accounts.js
```

This creates demo accounts for testing:
- Admin: `admin@gmail.com` / `admin@123`
- Student: `demo.student@example.com` / `demostudent123`
- Company: `demo.company@example.com` / `democompany123`
- College: `demo.college@example.com` / `democollege123`

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
npm start
```
Backend runs on: http://localhost:5000

### Start Frontend Server
```bash
cd frontend
npm start
```
Frontend runs on: http://localhost:3000

## 📁 Project Structure

```
DMBS mini project/
├── backend/
│   ├── config/          # Database configuration
│   ├── middleware/      # Authentication middleware
│   ├── routes/          # API routes
│   ├── uploads/         # File uploads
│   ├── .env            # Environment variables (not in git)
│   ├── .env.example    # Environment template
│   ├── server.js       # Main server file
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # React context (Auth)
│   │   ├── pages/       # Page components
│   │   ├── services/    # API service layer
│   │   ├── App.js       # Main app component
│   │   └── index.js     # Entry point
│   └── package.json
├── .gitignore
├── README.md
└── setup-demo-accounts.js
```

## 🔐 Demo Accounts

After running `setup-demo-accounts.js`, you can login with:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@gmail.com | admin@123 |
| Admin | admin@example.com | admin123 |
| Student | demo.student@example.com | demostudent123 |
| Company | demo.company@example.com | democompany123 |
| College | demo.college@example.com | democollege123 |

## 🎯 Key Features Implemented

- ✅ User authentication with JWT
- ✅ Role-based access control (Student/Company/College/Admin)
- ✅ Internship posting and browsing
- ✅ Application submission and tracking
- ✅ Resume upload functionality
- ✅ Company approval workflow
- ✅ Student placement tracking for colleges
- ✅ Real-time search and filtering
- ✅ Responsive design
- ✅ Professional UI/UX

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Environment variables for sensitive data
- Protected API routes
- Role-based authorization
- SQL injection prevention
- XSS protection

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🐛 Known Issues

None currently reported.

## 📝 Future Enhancements

- Email notifications
- Advanced analytics dashboard
- Resume parsing
- Interview scheduling
- Chat functionality
- Mobile app

## 👥 Contributors

- Your Name

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Bootstrap team for the UI framework
- React team for the frontend library
- Express.js team for the backend framework

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Made with ❤️ for Digital Internship & Placement Management**
