
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Pill, Mail, Lock, Eye, EyeOff } from "lucide-react";
import "../styles/auth.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email &&
        item.password === formData.password
    );

    if (!user) {
      alert("Invalid email or password. Please register first.");
      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        name: user.name,
        email: user.email
      })
    );

    navigate("/app");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-brand">
          <Pill size={30} />
          <h2>MediTrack</h2>
        </div>

        <h1>Welcome Back!</h1>
        <p>Login to manage your medicine schedule.</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <div className="auth-input-wrapper">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>

          <div className="auth-input-wrapper">
            <Lock size={18} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button type="submit" className="auth-submit-button">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
