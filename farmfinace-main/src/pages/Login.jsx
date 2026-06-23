import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { farmerLogin } from "../apis/apis";
import "../styles/Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Background carousel images
  const backgroundImages = [
    {
      url: "https://images.unsplash.com/photo-1574323347407-f5e1a6d59eef?w=1200&h=800&fit=crop",
      title: "Welcome Back",
      description: "Access your agricultural finance portal"
    },
    {
      url: "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=1200&h=800&fit=crop",
      title: "Secure Login",
      description: "Your farming journey continues here"
    },
    {
      url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200&h=800&fit=crop",
      title: "Digital Agriculture",
      description: "Modern solutions for modern farmers"
    }
  ];

  // Auto-slide background
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [backgroundImages.length]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleLogin(e) {
    e.preventDefault();
    setIsLoading(true);

    // Admin check directly in frontend
    if (form.email === "admin@gmail.com" && form.password === "admin123") {
      setTimeout(() => {
        setIsLoading(false);
        navigate("/admin_dashboard");
      }, 1000);
      return;
    }

    try {
      const isFarmerValid = await farmerLogin(form);
      if (isFarmerValid) {
        setTimeout(() => {
          setIsLoading(false);
          navigate("/farmer_dashboard", { state: { email: form.email } });
        }, 1000);
      } else {
        setIsLoading(false);
        alert("Invalid farmer credentials!");
      }
    } catch (err) {
      setIsLoading(false);
      alert("Error logging in");
      console.error(err);
    }
  }

  return (
    <div className="login-container">
      {/* Animated Background */}
      <div className="login-bg-animation">
        <div className="login-leaf login-leaf1">🌾</div>
        <div className="login-leaf login-leaf2">🌱</div>
        <div className="login-leaf login-leaf3">🍃</div>
        <div className="login-leaf login-leaf4">🌿</div>
        <div className="login-leaf login-leaf5">🍀</div>
        <div className="login-leaf login-leaf6">🌾</div>
      </div>

      {/* Background Carousel */}
      <div className="login-background-carousel">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`login-bg-slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: `linear-gradient(rgba(21,128,61,0.7), rgba(21,128,61,0.7)), url(${image.url})`
            }}
          >
            <div className="login-bg-content">
              <h1 className="login-bg-title">{image.title}</h1>
              <p className="login-bg-description">{image.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Login Form */}
      <div className="login-form-container">
        <div className="login-form-wrapper">
          <div className="login-header">
            <div className="login-logo">
              <span className="login-logo-icon">🌾</span>
              <h1 className="login-logo-text">AgroFinance</h1>
            </div>
            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Sign in to your agricultural finance account</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="login-input-group">
              <label className="login-label">Email Address</label>
              <div className="login-input-wrapper">
                <span className="login-input-icon">📧</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                  className="login-input"
                  required
                />
              </div>
            </div>

            <div className="login-input-group">
              <label className="login-label">Password</label>
              <div className="login-input-wrapper">
                <span className="login-input-icon">🔒</span>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  className="login-input"
                  required
                />
              </div>
            </div>

            <div className="login-options">
              <label className="login-checkbox-container">
                <input type="checkbox" className="login-checkbox" />
                <span className="login-checkbox-checkmark"></span>
                Remember me
              </label>
              <Link to="/forgot-password" className="login-forgot-link">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className={`login-submit-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="login-spinner"></span>
                  Signing in...
                </>
              ) : (
                <>
                  <span className="login-btn-icon">🚀</span>
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="login-divider">
            <span>or</span>
          </div>

          <div className="login-demo-accounts">
            <h4 className="login-demo-title">Quick Login Options</h4>
            <div className="login-demo-buttons">
              <button
                onClick={() => setForm({ email: "admin@gmail.com", password: "admin123" })}
                className="login-demo-btn admin"
              >
                <span className="login-demo-icon">👨‍💼</span>
                Admin Demo
              </button>
              <button
                onClick={() => setForm({ email: "farmer@gmail.com", password: "farmer123" })}
                className="login-demo-btn farmer"
              >
                <span className="login-demo-icon">👨‍🌾</span>
                Farmer Demo
              </button>
            </div>
          </div>

          <div className="login-footer">
            <p className="login-signup-text">
              Don't have an account?{" "}
              <Link to="/signup" className="login-signup-link">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="login-floating-elements">
        <div className="login-floating-card login-card1">
          <span className="login-floating-icon">💰</span>
          <p>Secure Loans</p>
        </div>
        <div className="login-floating-card login-card2">
          <span className="login-floating-icon">🎯</span>
          <p>Easy Subsidies</p>
        </div>
        <div className="login-floating-card login-card3">
          <span className="login-floating-icon">📊</span>
          <p>Track Progress</p>
        </div>
      </div>
    </div>
  );
}