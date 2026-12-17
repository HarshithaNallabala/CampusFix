# CampusFix – Campus Complaint Management System

CampusFix is a MERN stack-based campus complaint management system designed to make campus issue reporting and resolution more organized and transparent. Students can report campus-related issues and track their resolution, while administrators can manage complaints, update their status, and maintain an audit history of deleted complaints.

## Live Application

- **Frontend:** https://campus-o88u2zdqz-harshithas-projects-67f523a3.vercel.app
- **Backend API:** https://campusfix-backend-pu9k.onrender.com
- **GitHub Repository:** https://github.com/HarshithaNallabala/CampusFix

## Application Screenshots

### Home Page

![CampusFix Home Page](screenshots/Home_Page.png)

### Student Dashboard

Students can submit complaints, view their reported issues, track status updates, and delete complaints while they are still Pending.

![Student Dashboard](screenshots/StudentDashboard_1.png)

![Student Dashboard - Additional View](screenshots/StudentDashboard_2.png)

### Administrator Dashboard

Administrators can view complaints, access student information, update complaint statuses, and delete complaints with a mandatory reason.

![Admin Dashboard](screenshots/AdminDashboard_1.png)

![Admin Dashboard - Additional View](screenshots/AdminDashboard_2.png)

### Deletion History

The deletion history provides an audit trail containing deleted complaint details, the administrator responsible, deletion reason, and timestamp.

![Complaint Deletion History](screenshots/Deletion_History.png)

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

## Application Architecture

CampusFix follows a client-server architecture:

1. **Frontend:** React handles the user interface, navigation, forms, dashboards, and API communication.
2. **Backend:** Express.js exposes REST API endpoints and processes authentication, authorization, and complaint-related operations.
3. **Database:** MongoDB stores user accounts, complaints, and complaint deletion records through Mongoose models.
4. **Authentication:** JWT tokens are used to authenticate requests. Role-based middleware restricts administrative operations.
5. **Audit workflow:** When an administrator deletes a complaint, the application records the deletion details and reason in the deletion history.

### Main Workflows

- **Student workflow:** Register/Login → Submit Complaint → Track Status → View Updates.
- **Administrator workflow:** Login → View Complaints → Update Status → Delete Complaint with Reason → Review Deletion History.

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
├── screenshots/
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

## Testing and Verification

The application was manually tested through its deployed frontend and backend.

The following end-to-end workflow was verified:

1. Logged in as a student and submitted a test complaint.
2. Logged in as an administrator and confirmed that the complaint and student details were displayed correctly.
3. Updated the complaint status to **In Progress**.
4. Logged in as the student and verified that the updated status was reflected.
5. Deleted the test complaint from the administrator dashboard with a deletion reason.
6. Verified that the complaint appeared in the deletion history with the corresponding details.

Authentication, role-based access, and backend API behavior were also checked during development.

Additional edge cases were reviewed through source-code inspection and Code0-generated test scenarios. These scenarios were used as a review checklist and are not presented as separately executed automated tests.

## Code0 Development Experience

Code0, a VS Code extension, was used during development to support code understanding, code reviews, and test planning. The suggestions were checked against the actual implementation before being treated as findings.

### Activity 1: Project Architecture and Code Understanding

- **Task:** Understand the overall MERN architecture and trace the major application workflows.
- **Code0 usage:** Examined the React frontend, Express backend, MongoDB models, JWT authentication, role-based authorization, complaint submission, status updates, and deletion history.
- **Independent verification:** Cross-checked the explanations against the actual routes, controllers, middleware, models, and frontend API calls.
- **Outcome:** Developed a structured understanding of the application architecture, request flow, authentication mechanism, and database operations.

### Activity 2: Backend Code Quality and Security Review

- **Task:** Review backend security, validation, error handling, and maintainability.
- **Code0 usage:** Examined Express routes, controllers, authentication middleware, and Mongoose models.
- **Independent verification:** Checked the suggested findings against the corresponding backend implementation.
- **Key findings:** Opportunities for login rate limiting, improved input validation, consistent HTTP error responses, JWT revocation handling, and atomic complaint deletion with audit logging.
- **Outcome:** Identified potential backend improvements and understood the importance of security and reliable database operations.

### Activity 3: Frontend Code Quality Review

- **Task:** Evaluate frontend usability, state management, API integration, and authentication handling.
- **Code0 usage:** Reviewed React pages, Axios configuration, protected routes, form handling, and dashboard components.
- **Independent verification:** Cross-checked the findings against the frontend source code and existing application behavior.
- **Key findings:** Opportunities to improve dashboard loading states, reduce unnecessary API requests, prevent repeated deletion submissions, and handle unauthorized API responses centrally.
- **Outcome:** Identified frontend reliability, performance, and maintainability improvements.

### Activity 4: MongoDB Schema and Database Validation Review

- **Task:** Evaluate database models, schema validation, references, indexing, and data consistency.
- **Code0 usage:** Analyzed the User, Complaint, and ComplaintDeletionLog Mongoose models and their corresponding controller operations.
- **Independent verification:** Checked the suggested findings against the model definitions and database operations without modifying database records.
- **Key findings:** Duplicate-key handling, validation error handling, malformed ObjectId handling, reference integrity, and non-atomic deletion logging.
- **Outcome:** Improved understanding of MongoDB indexes, Mongoose validation, references, and database reliability.

### Activity 5: Application Testing and Edge-Case Review

- **Task:** Review application behavior across authentication, authorization, complaint management, and deletion history.
- **Code0 usage:** Generated 20 test scenarios covering registration, login, protected routes, student/admin permissions, complaint operations, deletion history, malformed IDs, and API failures.
- **Independent verification:** Compared the suggested scenarios with the actual source code and previously completed manual application tests.
- **Key findings:** Potential issues involving malformed database IDs, validation responses, expired token handling, and concurrent deletion operations.
- **Outcome:** Created a structured testing checklist and distinguished source-code review scenarios from runtime tests that had actually been performed.

## Known Limitations and Future Improvements

The following areas were identified for further improvement:

- **Rate limiting:** Authentication endpoints do not currently have dedicated rate limiting.
- **Token lifecycle:** Server-side token revocation and centralized handling of expired sessions can be improved.
- **Input validation:** More comprehensive input validation and consistent handling of malformed database IDs are needed.
- **Deletion reliability:** Complaint deletion and its corresponding audit-log creation are separate database operations and could be made atomic.
- **Scalability:** Pagination and more advanced filtering can improve performance as the number of complaints increases.
- **User experience:** Dashboard loading states and centralized API error handling can be improved.

### Future Enhancements

- Complaint search and advanced filtering.
- Email notifications for complaint status updates.
- Complaint analytics and reporting.
- Image attachments for complaints.

## Deployment

CampusFix is deployed using:

- **Vercel:** React frontend hosting.
- **Render:** Node.js and Express backend hosting.
- **MongoDB Atlas:** Cloud database hosting.

Environment variables are configured separately in the deployment platforms. Sensitive credentials are not stored in the repository.

## Author

**Harshitha Nallabala**

GitHub: https://github.com/HarshithaNallabala

LinkedIn: https://www.linkedin.com/in/nallabala-harshitha/

---

*CampusFix – Making campus issue reporting and resolution more organized, transparent, and accountable.*
