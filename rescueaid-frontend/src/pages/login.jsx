import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await api.post("login/", formData);

      // Store authentication token
      localStorage.setItem("token", response.data.token);

      // Store user details
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Display success message
      setSuccess("Login successful! Welcome to RescueAid.");

      // Redirect based on user role
      const user = response.data.user;

      setTimeout(() => {
        if (user.role === "VOLUNTEER") {
          navigate("/volunteer-dashboard");
        } else {
          navigate("/");
        }
      }, 1500);
    } catch (err) {
      if (err.response?.data) {
        setError(
          err.response.data.non_field_errors?.[0] ||
            "Invalid username or password.",
        );
      } else {
        setError("Unable to connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h1>Welcome Back!</h1>
      <p>Login to your RescueAid account</p>

      {/* Error Message */}
      {error && <p className="error-message">{error}</p>}

      {/* Success Message */}
      {success && <p className="success-message">{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit" className="primary-btn" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Sign Up</Link>
      </p>

      <Link to="/">Back to Home</Link>
      <p>
        <Link to="/forgot-password">Forgot Password?</Link>
      </p>
    </div>
  );
}

export default Login;
