
import { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const response = await API.post("/auth/register", formData);

      setMessage(response.data.message);

      setFormData({
        name: "",
        email: "",
        password: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <Link to="/" className="auth-brand-logo">
          Campus<span>Fix</span>
        </Link>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">JOIN THE CAMPUSFIX COMMUNITY</span>

          <h1>
            Your campus.
            <br />
            Your voice.
            <br />
            Our solution.
          </h1>

          <p>
            Be part of a smarter campus where every issue gets
            attention and every improvement makes a difference.
          </p>

          <div className="auth-benefits">
            <div>✓ Create your student account</div>
            <div>✓ Report campus issues easily</div>
            <div>✓ Follow complaint updates</div>
          </div>
        </div>

        <div className="auth-brand-footer">
          Making campus life better, together.
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-container">
          <Link to="/" className="auth-mobile-logo">
            Campus<span>Fix</span>
          </Link>

          <span className="auth-form-label">GET STARTED</span>

          <h2>Create an account</h2>

          <p className="auth-subtitle">
            Join CampusFix and make your campus better.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                className="form-control"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                className="form-control"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                className="form-control"
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary auth-submit"
              disabled={isLoading}
            >
              {isLoading ? "Creating account..." : "Create Account →"}
            </button>
          </form>

          {message && (
            <p className={`auth-message ${
              message.toLowerCase().includes("success") ||
              message.toLowerCase().includes("registered")
                ? "success"
                : "error"
            }`}>
              {message}
            </p>
          )}

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>

          <Link to="/" className="auth-back-link">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
