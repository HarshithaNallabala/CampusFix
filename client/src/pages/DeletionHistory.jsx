
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./DeletionHistory.css";

function DeletionHistory() {
  const [logs, setLogs] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchDeletionLogs();
  }, []);

  const fetchDeletionLogs = async () => {
    try {
      const response = await API.get("/complaints/admin/deletion-logs");
      setLogs(response.data.logs);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load deletion history"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="history-dashboard">

      <aside className="history-sidebar">
        <Link to="/" className="dashboard-logo">
          Campus<span>Fix</span>
        </Link>

        <div className="sidebar-section-label">ADMINISTRATION</div>

        <nav className="admin-sidebar-nav">
          <Link to="/admin-dashboard" className="admin-nav-link">
            <span>▦</span> Overview
          </Link>

          <Link
            to="/deletion-history"
            className="admin-nav-link active"
          >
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

      <main className="history-main">

        <header className="admin-topbar">
          <div>
            <span className="topbar-label">ADMINISTRATION PORTAL</span>
            <h2>Deletion History</h2>
          </div>

          <div className="admin-topbar-badge">
            <span>●</span> Administrator
          </div>
        </header>

        <div className="history-content">

          <section className="history-welcome">
            <span className="welcome-label">AUDIT MANAGEMENT</span>
            <h1>Complaint Deletion History</h1>
            <p>
              Review previously deleted complaints and track administrative actions.
            </p>
          </section>

          <section className="history-stat-card">
            <div className="admin-stat-icon stat-blue">▤</div>
            <div>
              <p>Total Deleted Complaints</p>
              <h2>{logs.length}</h2>
              <small>Recorded deletion activities</small>
            </div>
          </section>

          {message && (
            <div className="admin-message error">
              {message}
            </div>
          )}

          <section className="history-panel">
            <div className="admin-panel-heading">
              <div>
                <span className="panel-eyebrow">AUDIT RECORDS</span>
                <h2>Deleted Complaints</h2>
                <p>Complete history of admin deletion activities.</p>
              </div>

              <span className="admin-total-badge">
                {logs.length} Records
              </span>
            </div>

            {loading ? (
              <div className="history-empty">
                Loading deletion history...
              </div>
            ) : logs.length === 0 ? (
              <div className="history-empty">
                <div>📭</div>
                <h3>No deletion records found</h3>
                <p>Admin deletion activities will appear here.</p>
              </div>
            ) : (
              <div className="history-list">
                {logs.map((log) => (
                  <article className="history-card" key={log._id}>

                    <div className="history-card-header">
                      <div>
                        <span className="history-label">COMPLAINT TITLE</span>
                        <h3>{log.complaintTitle}</h3>
                      </div>

                      <span className="deleted-badge">Deleted</span>
                    </div>

                    <div className="history-details">
                      <div>
                        <span>COMPLAINT ID</span>
                        <strong>{log.complaintId}</strong>
                      </div>

                      <div>
                        <span>DELETED BY</span>
                        <strong>
                          {log.deletedBy?.name || "Unknown Admin"}
                        </strong>
                        <small>
                          {log.deletedBy?.email || "Email unavailable"}
                        </small>
                      </div>

                      <div>
                        <span>DELETION DATE</span>
                        <strong>{formatDate(log.deletedAt)}</strong>
                      </div>
                    </div>

                    <div className="history-reason">
                      <span>REASON FOR DELETION</span>
                      <p>{log.reason}</p>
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

export default DeletionHistory;
