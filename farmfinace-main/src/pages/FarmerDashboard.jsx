import React, { useState, useEffect } from 'react';
import { useLocation, Link } from "react-router-dom";
import '../styles/FarmerDashboard.css';

export default function FarmerDashboard() {
  const location = useLocation();
  const email = location.state?.email;
  const [currentSlide, setCurrentSlide] = useState(0);

  // Agricultural images for carousel
  const carouselImages = [
    {
      url: "https://images.unsplash.com/photo-1574323347407-f5e1a6d59eef?w=800&h=400&fit=crop",
      title: "Sustainable Farming",
      description: "Modern agricultural practices for better yields"
    },
    {
      url: "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=800&h=400&fit=crop",
      title: "Green Fields",
      description: "Lush green farmlands across the country"
    },
    {
      url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop",
      title: "Agricultural Technology",
      description: "Embracing technology for smart farming"
    },
    {
      url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=400&fit=crop",
      title: "Harvest Time",
      description: "Celebrating the fruits of hard work"
    }
  ];

  // Stats data
  const statsData = [
    { label: "Active Loans", value: "12,450", icon: "💰", trend: "+8%" },
    { label: "Subsidies Approved", value: "8,320", icon: "🌾", trend: "+15%" },
    { label: "Farmers Helped", value: "45,670", icon: "👥", trend: "+12%" },
    { label: "Success Rate", value: "94%", icon: "📈", trend: "+3%" }
  ];

  // Auto-slide carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [carouselImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  return (
    <div className="farmer-dashboard">
      {/* Animated Background */}
      <div className="bg-animation">
        <div className="leaf leaf1">🍃</div>
        <div className="leaf leaf2">🌿</div>
        <div className="leaf leaf3">🍀</div>
        <div className="leaf leaf4">🌱</div>
        <div className="leaf leaf5">🍃</div>
        <div className="leaf leaf6">🌿</div>
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <span className="nav-icon">🌾</span>
            <h4>Farmer Dashboard</h4>
          </div>
          <div className="nav-links">
            <Link to="/apply_loan" state={{ email }} className="nav-link">
              <span className="link-icon">💰</span>
              Apply Loan
            </Link>
            <Link to="/repay_loan" state={{ email }} className="nav-link">
              <span className="link-icon">💳</span>
              Repay Loan
            </Link>
            <Link to="/apply_subsidy" state={{ email }} className="nav-link">
              <span className="link-icon">🎯</span>
              Apply Subsidy
            </Link>
            <Link to="/track_requests" state={{ email }} className="nav-link">
              <span className="link-icon">📊</span>
              Track Requests
            </Link>
            <Link to="/chatbot" state={{ email }} className="nav-link">
              <span className="link-icon">🤖</span>
              Chatbot
            </Link>
            <Link to="/" state={{ email }} className="nav-link logout">
              <span className="link-icon">🚪</span>
              Logout
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section with Carousel */}
        <section className="hero-section">
          <div className="carousel-container">
            <div className="carousel-wrapper">
              {carouselImages.map((image, index) => (
                <div
                  key={index}
                  className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${image.url})`
                  }}
                >
                  <div className="slide-content">
                    <h2 className="slide-title">{image.title}</h2>
                    <p className="slide-description">{image.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="carousel-btn prev" onClick={prevSlide}>
              <span>‹</span>
            </button>
            <button className="carousel-btn next" onClick={nextSlide}>
              <span>›</span>
            </button>
            
            <div className="carousel-indicators">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>

          <div className="welcome-overlay">
            <div className="welcome-card">
              <div className="welcome-header">
                <h2>🌾 Welcome, Farmer!</h2>
                <p className="user-email">{email}</p>
              </div>
              <p className="welcome-text">
                Empowering agriculture through digital innovation. Access loans, subsidies, and track your farming journey with us.
              </p>
              <div className="quick-actions">
                <Link to="/apply_loan" state={{ email }} className="action-btn primary">
                  Apply for Loan
                </Link>
                <Link to="/apply_subsidy" state={{ email }} className="action-btn secondary">
                  Get Subsidy
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="container">
            <h3 className="section-title">Platform Statistics</h3>
            <div className="stats-grid">
              {statsData.map((stat, index) => (
                <div key={index} className="stat-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-content">
                    <h4 className="stat-value">{stat.value}</h4>
                    <p className="stat-label">{stat.label}</p>
                    <span className="stat-trend">{stat.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <h3 className="section-title">Our Services</h3>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🏦</div>
                <h4>Easy Loan Applications</h4>
                <p>Apply for agricultural loans with minimal paperwork and quick approval process.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎁</div>
                <h4>Government Subsidies</h4>
                <p>Access various government subsidies designed to support modern farming practices.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📱</div>
                <h4>Digital Tracking</h4>
                <p>Track all your applications and requests in real-time through our digital platform.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🤝</div>
                <h4>24/7 Support</h4>
                <p>Get assistance anytime with our AI chatbot and dedicated support team.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Agricultural Finance Platform. Growing together for a sustainable future. 🌱</p>
        </div>
      </footer>
    </div>
  );
}