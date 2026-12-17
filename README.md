# CampusFix – Campus Complaint Management System

CampusFix is a MERN stack-based campus complaint management system that allows students to report campus-related issues and track their resolution. Administrators can manage complaints, update their status, and maintain an audit history of deleted complaints.

## Live Application

- **Frontend:** https://campus-o88u2zdqz-harshithas-projects-67f523a3.vercel.app
- **Backend API:** https://campusfix-backend-pu9k.onrender.com
- **GitHub Repository:** https://github.com/HarshithaNallabala/CampusFix

## Features

### Student
- Student registration and login.
- Secure authentication using JSON Web Tokens (JWT).
- Submit complaints with title, description, category, and location.
- View and track submitted complaints.
- Delete complaints only while their status is Pending.

### Administrator
- Secure admin authentication and role-based access control.
- View all submitted complaints.
- View complaint details and student information.
- Update complaint statuses (Pending, In Progress, Resolved).
- Delete complaints with a mandatory reason.
- View deletion history, including complaint details, administrator information, deletion date, and reason.

### Security
- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based authorization.
- Protected frontend routes and backend APIs.
- Student complaint ownership verification.
- Server-side validation of complaint deletion permissions.

### Audit Management
- Stores deleted complaint details in MongoDB.
- Records the administrator responsible for deletion.
- Maintains deletion reasons and timestamps.
- Provides a dedicated admin deletion history dashboard.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios |
| Routing | React Router |
| Deployment | Vercel, Render |

## Project Structure

```text
CampusFix/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── StudentDashboard.jsx
│       │   ├── AdminDashboard.jsx
│       │   └── DeletionHistory.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/HarshithaNallabala/CampusFix.git
cd CampusFix
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a student |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/users/profile` | Get logged-in user profile |
| GET | `/api/admin/dashboard` | Access admin dashboard |
| POST | `/api/complaints` | Submit a complaint |
| GET | `/api/complaints/my` | Get student's complaints |
| GET | `/api/complaints` | Get all complaints (admin) |
| PATCH | `/api/complaints/:id/status` | Update complaint status |
| DELETE | `/api/complaints/:id` | Delete own pending complaint |
| DELETE | `/api/complaints/admin/:id` | Admin deletion with reason |
| GET | `/api/complaints/admin/deletion-logs` | Retrieve deletion history |

All protected endpoints require a valid JWT. Administrative endpoints additionally require the admin role.

## Deployment

CampusFix is deployed using:

- **Vercel:** React frontend hosting.
- **Render:** Node.js and Express backend hosting.
- **MongoDB Atlas:** Cloud database hosting.

Environment variables are configured separately in the deployment platforms. Sensitive credentials are not stored in the repository.

## Future Enhancements

- Complaint search and advanced filtering.
- Email notifications for complaint status updates.
- Complaint analytics and reporting.
- Image attachments for complaints.

## Author

**Harshitha Nallabala**

GitHub: https://github.com/HarshithaNallabala

LinkedIn: https://www.linkedin.com/in/nallabala-harshitha/

---

*CampusFix – Making campus issue reporting and resolution more organized, transparent, and accountable.*
