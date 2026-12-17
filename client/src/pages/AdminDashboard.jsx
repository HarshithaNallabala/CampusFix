
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchAllComplaints();
  }, []);

  const fetchAllComplaints = async () => {
    try {
      const response = await API.get("/complaints");
      setComplaints(response.data.complaints);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load complaints"
      );
    }
  };

  const handleStatusChange = async (complaintId, newStatus) => {
    setUpdatingId(complaintId);
    setMessage("");

    try {
      await API.patch(
        `/complaints/${complaintId}/status`,
        { status: newStatus }
      );

      setMessage("Complaint status updated successfully!");
      await fetchAllComplaints();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to update status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  
  const handleDeleteComplaint = async (complaintId) => {
    const reason = window.prompt(
      "Please enter the reason for deleting this complaint:"
    );

    if (reason === null) {
      return;
    }

    if (!reason.trim()) {
      setMessage("Deletion reason is required.");
      return;
    }

    setDeletingId(complaintId);
    setMessage("");

    try {
      await API.delete(`/complaints/admin/${complaintId}`, {
        data: { reason: reason.trim() },
      });

      setMessage("Complaint deleted successfully! Audit log recorded.");
      await fetchAllComplaints();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to delete complaint"
      );
    } finally {
      setDeletingId(null);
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
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <Link to="/" className="dashboard-logo">
          Campus<span>Fix</span>
        </Link>

        <div className="sidebar-section-label">ADMINISTRATION</div>

        <nav className="admin-sidebar-nav">
          <a href="#admin-overview" className="admin-nav-link active">
            <span>▦</span> Overview
          </a>

          <a href="#all-complaints" className="admin-nav-link">
            <span>▤</span> All Complaints
          </a>

          <Link to="/deletion-history" className="admin-nav-link">
            <span>▤</span> Deletion History
          </Link>
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Admin Account</small>
            </div>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Topbar */}
        <header className="admin-topbar">
          <div>
            <span className="topbar-label">ADMINISTRATION PORTAL</span>
            <h2>Admin Dashboard</h2>
          </div>

          <div className="admin-topbar-badge">
            <span>●</span> Administrator
          </div>
        </header>

        <div className="admin-content">

          {/* Welcome */}
          <section id="admin-overview" className="admin-welcome">
            <div>
              <span className="welcome-label">CAMPUS MANAGEMENT</span>
              <h1>Complaint Management</h1>
              <p>
                Monitor student complaints and keep campus operations running smoothly.
              </p>
            </div>
          </section>

          {/* Statistics */}
          <section className="admin-stats">
            <div className="admin-stat-card">
              <div className="admin-stat-icon stat-blue">▤</div>
              <div>
                <p>Total Complaints</p>
                <h2>{totalComplaints}</h2>
                <small>All reported issues</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon stat-orange">◷</div>
              <div>
                <p>Pending</p>
                <h2>{pendingCount}</h2>
                <small>Awaiting attention</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon stat-purple">↻</div>
              <div>
                <p>In Progress</p>
                <h2>{progressCount}</h2>
                <small>Being addressed</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon stat-green">✓</div>
              <div>
                <p>Resolved</p>
                <h2>{resolvedCount}</h2>
                <small>Successfully completed</small>
              </div>
            </div>
          </section>

          {/* Message */}
          {message && (
            <div className={`admin-message ${
              message.toLowerCase().includes("success") ? "success" : "error"
            }`}>
              {message}
              <button onClick={() => setMessage("")}>×</button>
            </div>
          )}

          {/* Complaint Management */}
          <section id="all-complaints" className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <span className="panel-eyebrow">ISSUE MANAGEMENT</span>
                <h2>All Student Complaints</h2>
                <p>Review reported issues and update their current status.</p>
              </div>

              <span className="admin-total-badge">
                {totalComplaints} Reports
              </span>
            </div>

            {complaints.length === 0 ? (
              <div className="admin-empty-state">
                <div>📭</div>
                <h3>No complaints found</h3>
                <p>Student complaints will appear here when submitted.</p>
              </div>
            ) : (
              <div className="admin-complaint-list">
                {complaints.map((complaint) => (
                  <article
                    className="admin-complaint-card"
                    key={complaint._id}
                  >
                    <div className="admin-complaint-top">
                      <div className="admin-complaint-title">
                        <div className="admin-complaint-icon">📌</div>
                        <div>
                          <h3>{complaint.title}</h3>
                          <span>{complaint.category}</span>
                        </div>
                      </div>

                      <span className={`status-badge ${getStatusClass(complaint.status)}`}>
                        {complaint.status}
                      </span>
                    </div>

                    <p className="admin-complaint-description">
                      {complaint.description}
                    </p>

                    <div className="admin-complaint-information">
                      <div>
                        <span>LOCATION</span>
                        <strong>⌖ {complaint.location}</strong>
                      </div>

                      <div>
                        <span>REPORTED BY</span>
                        <strong>
                          {complaint.reportedBy?.name || "Unknown Student"}
                        </strong>
                      </div>

                      <div>
                        <span>STUDENT EMAIL</span>
                        <strong>
                          {complaint.reportedBy?.email || "Not available"}
                        </strong>
                      </div>
                    </div>

                    <div className="admin-complaint-footer">
                      <div>
                        <label htmlFor={`status-${complaint._id}`}>
                          Update Complaint Status
                        </label>

                        <select
                          id={`status-${complaint._id}`}
                          className="form-control admin-status-select"
                          value={complaint.status}
                          disabled={updatingId === complaint._id}
                          onChange={(e) =>
                            handleStatusChange(
                              complaint._id,
                              e.target.value
                            )
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </div>

                      {updatingId === complaint._id && (
                        <span className="updating-text">Updating...</span>
                      )}

                      <button
                        className="admin-delete-btn"
                        onClick={() => handleDeleteComplaint(complaint._id)}
                        disabled={deletingId === complaint._id}
                      >
                        {deletingId === complaint._id ? "Deleting..." : "Delete Complaint"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <footer className="admin-footer">
            © 2026 CampusFix. Administration Portal.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
