
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "./StudentDashboard.css";

function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const [complaintData, setComplaintData] = useState({
    title: "",
    description: "",
    category: "Electrical",
    location: "",
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const profileResponse = await API.get("/users/profile");
      setUser(profileResponse.data.user);

      const complaintsResponse = await API.get("/complaints/my");
      setComplaints(complaintsResponse.data.complaints);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load dashboard"
      );
    }
  };

  const handleChange = (e) => {
    setComplaintData({
      ...complaintData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    try {
      await API.post("/complaints", complaintData);

      setComplaintData({
        title: "",
        description: "",
        category: "Electrical",
        location: "",
      });

      setMessage("Complaint submitted successfully!");
      await fetchDashboardData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to submit complaint"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (complaintId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this complaint?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/complaints/${complaintId}`);

      setMessage("Complaint deleted successfully!");
      await fetchDashboardData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to delete complaint"
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const totalComplaints = complaints.length;
  const pendingCount = complaints.filter(
    (item) => item.status === "Pending"
  ).length;
  const progressCount = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;
  const resolvedCount = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  const getStatusClass = (status) => {
    if (status === "Pending") return "status-pending";
    if (status === "In Progress") return "status-progress";
    if (status === "Resolved") return "status-resolved";
    return "";
  };

  return (
    <div className="student-dashboard">

      {/* Sidebar */}
      <aside className="student-sidebar">
        <Link to="/" className="dashboard-logo">
          Campus<span>Fix</span>
        </Link>

        <div className="sidebar-section-label">MENU</div>

        <nav className="sidebar-nav">
          <a href="#overview" className="sidebar-link active">
            <span>▦</span> Overview
          </a>

          <a href="#new-complaint" className="sidebar-link">
            <span>＋</span> New Complaint
          </a>

          <a href="#my-complaints" className="sidebar-link">
            <span>▤</span> My Complaints
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase() || "S"}
            </div>

            <div className="sidebar-user-info">
              <strong>{user?.name || "Student"}</strong>
              <small>Student Account</small>
            </div>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="student-main">

        {/* Top Bar */}
        <header className="student-topbar">
          <div>
            <span className="topbar-label">STUDENT PORTAL</span>
            <h2>Dashboard</h2>
          </div>

          <div className="topbar-profile">
            <div className="topbar-avatar">
              {user?.name?.charAt(0).toUpperCase() || "S"}
            </div>
            <div>
              <strong>{user?.name || "Loading..."}</strong>
              <small>Student</small>
            </div>
          </div>
        </header>

        {/* Overview */}
        <section id="overview" className="student-content">
          <div className="welcome-section">
            <div>
              <span className="welcome-label">YOUR CAMPUS, YOUR VOICE</span>
              <h1>
                Welcome back, {user?.name?.split(" ")[0] || "Student"}!
              </h1>
              <p>
                Here's an overview of your campus complaints and their progress.
              </p>
            </div>

            <a href="#new-complaint" className="btn btn-primary">
              + Report an Issue
            </a>
          </div>

          {/* Statistics */}
          <div className="student-stats">
            <div className="student-stat-card">
              <div className="stat-icon stat-blue">▤</div>
              <div>
                <p>Total Complaints</p>
                <h2>{totalComplaints}</h2>
                <small>All submitted complaints</small>
              </div>
            </div>

            <div className="student-stat-card">
              <div className="stat-icon stat-orange">◷</div>
              <div>
                <p>Pending</p>
                <h2>{pendingCount}</h2>
                <small>Awaiting attention</small>
              </div>
            </div>

            <div className="student-stat-card">
              <div className="stat-icon stat-purple">↻</div>
              <div>
                <p>In Progress</p>
                <h2>{progressCount}</h2>
                <small>Currently being addressed</small>
              </div>
            </div>

            <div className="student-stat-card">
              <div className="stat-icon stat-green">✓</div>
              <div>
                <p>Resolved</p>
                <h2>{resolvedCount}</h2>
                <small>Successfully completed</small>
              </div>
            </div>
          </div>

          {/* Complaint Form */}
          <section id="new-complaint" className="student-panel">
            <div className="panel-heading">
              <div>
                <span className="panel-eyebrow">HAVE AN ISSUE?</span>
                <h2>Submit a New Complaint</h2>
                <p>Provide the details below to report a campus issue.</p>
              </div>
              <div className="panel-heading-icon">📝</div>
            </div>

            <form onSubmit={handleSubmit} className="complaint-form">
              <div className="complaint-form-grid">
                <div className="form-group">
                  <label htmlFor="title">Complaint Title</label>
                  <input
                    id="title"
                    className="form-control"
                    type="text"
                    name="title"
                    placeholder="e.g. Classroom fan not working"
                    value={complaintData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Category</label>
                  <select
                    id="category"
                    className="form-control"
                    name="category"
                    value={complaintData.category}
                    onChange={handleChange}
                  >
                    <option value="Electrical">Electrical</option>
                    <option value="Plumbing">Plumbing</option>
                    <option value="Internet">Internet</option>
                    <option value="Cleanliness">Cleanliness</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="location">Location</label>
                  <input
                    id="location"
                    className="form-control"
                    type="text"
                    name="location"
                    placeholder="e.g. Academic Block, Room 204"
                    value={complaintData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    className="form-control"
                    name="description"
                    placeholder="Describe the issue in detail..."
                    value={complaintData.description}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="complaint-form-footer">
                <p>Please provide accurate information about the issue.</p>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Complaint →"}
                </button>
              </div>
            </form>
          </section>

          {/* Messages */}
          {message && (
            <div className={`student-message ${
              message.toLowerCase().includes("success") ? "success" : "error"
            }`}>
              {message}
              <button onClick={() => setMessage("")}>×</button>
            </div>
          )}

          {/* Complaints List */}
          <section id="my-complaints" className="student-panel complaints-panel">
            <div className="panel-heading complaints-heading">
              <div>
                <span className="panel-eyebrow">COMPLAINT HISTORY</span>
                <h2>My Complaints</h2>
                <p>Track the status of all the issues you've reported.</p>
              </div>

              <span className="complaint-count">
                {totalComplaints} Total
              </span>
            </div>

            {complaints.length === 0 ? (
              <div className="empty-complaints">
                <div>📭</div>
                <h3>No complaints yet</h3>
                <p>Your submitted complaints will appear here.</p>
              </div>
            ) : (
              <div className="complaint-list">
                {complaints.map((complaint) => (
                  <div className="student-complaint-card" key={complaint._id}>
                    <div className="complaint-card-main">
                      <div className="complaint-card-icon">📌</div>

                      <div className="complaint-card-details">
                        <h3>{complaint.title}</h3>
                        <p>{complaint.description}</p>

                        <div className="complaint-meta">
                          <span>▣ {complaint.category}</span>
                          <span>⌖ {complaint.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="complaint-card-actions">
                      <span className={`status-badge ${getStatusClass(complaint.status)}`}>
                        {complaint.status}
                      </span>

                      {complaint.status === "Pending" && (
                        <button
                          className="complaint-delete"
                          onClick={() => handleDelete(complaint._id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <footer className="student-footer">
            © 2026 CampusFix. Making campus life better, together.
          </footer>
        </section>
      </main>
    </div>
  );
}

export default StudentDashboard;
