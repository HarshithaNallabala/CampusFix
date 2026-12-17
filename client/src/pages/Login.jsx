
import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Login() {
  const [formData, setFormData] = useState({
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
      const response = await API.post("/auth/login", formData);

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setMessage("Login successful!");

      if (user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/student-dashboard");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed"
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
          <span className="auth-eyebrow">WELCOME TO CAMPUSFIX</span>

          <h1>
            Better campus.
            <br />
            Better experience.
          </h1>

          <p>
            One platform to report issues, track progress,
            and create a better campus environment.
          </p>

          <div className="auth-benefits">
            <div>✓ Simple complaint management</div>
            <div>✓ Transparent status tracking</div>
            <div>✓ Better communication</div>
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

          <span className="auth-form-label">ACCOUNT ACCESS</span>

          <h2>Welcome back!</h2>

          <p className="auth-subtitle">
            Sign in to continue to your CampusFix account.
          </p>

          <form onSubmit={handleSubmit}>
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
                placeholder="Enter your password"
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
              {isLoading ? "Signing in..." : "Sign In →"}
            </button>
          </form>

          {message && (
            <p className={`auth-message ${
              message === "Login successful!" ? "success" : "error"
            }`}>
              {message}
            </p>
          )}

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Create an account</Link>
          </p>

          <Link to="/" className="auth-back-link">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
