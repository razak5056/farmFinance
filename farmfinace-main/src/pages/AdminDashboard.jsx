import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import '../styles/AdminDashboard.css';

export default function AdminDashboard() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Admin-focused carousel images
  const carouselImages = [
    {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
      title: "Administrative Excellence",
      description: "Streamlining agricultural finance management"
    },
    {
      url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop",
      title: "Data-Driven Decisions",
      description: "Managing farmer requests with precision"
    },
    {
      url: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=800&h=400&fit=crop",
      title: "Digital Governance",
      description: "Modern solutions for agricultural administration"
    },
    {
      url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
      title: "Analytics & Insights",
      description: "Comprehensive overview of all operations"
    }
  ];

  // Admin stats data
  const adminStats = [
    { label: "Pending Requests", value: "127", icon: "📋", trend: "+23", color: "orange" },
    { label: "Approved Today", value: "45", icon: "✅", trend: "+12", color: "green" },
    { label: "Total Farmers", value: "2,847", icon: "👥", trend: "+156", color: "blue" },
    { label: "Active Loans", value: "1,234", icon: "💰", trend: "+89", color: "purple" }
  ];

  // Recent activities
  const recentActivities = [
    { type: "Loan Approved", farmer: "Ravi Kumar", amount: "₹50,000", time: "2 min ago" },
    { type: "Subsidy Request", farmer: "Priya Sharma", amount: "₹25,000", time: "5 min ago" },
    { type: "Loan Approved", farmer: "Amit Singh", amount: "₹75,000", time: "10 min ago" },
    { type: "Profile Updated", farmer: "Sita Devi", amount: "Profile", time: "15 min ago" }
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
    <div className="admin-dashboard">
      {/* Animated Background */}
      <div className="admin-bg-animation">
        <div className="admin-icon admin-icon1">⚙️</div>
        <div className="admin-icon admin-icon2">📊</div>
        <div className="admin-icon admin-icon3">💼</div>
        <div className="admin-icon admin-icon4">🎯</div>
        <div className="admin-icon admin-icon5">📈</div>
        <div className="admin-icon admin-icon6">🔧</div>
      </div>

      {/* Navigation */}
      <nav className="admin-navbar">
        <div className="admin-nav-container">
          <div className="admin-nav-brand">
            <span className="admin-nav-icon">👨‍💼</span>
            <h1>Admin Dashboard</h1>
          </div>
          <div className="admin-nav-links">
            <Link to="/approve_requests" className="admin-nav-link">
              <span className="admin-link-icon">✅</span>
              Approve Requests
            </Link>
            <Link to="/" className="admin-nav-link logout">
              <span className="admin-link-icon">🚪</span>
              Logout
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="admin-main-content">
        {/* Hero Section with Carousel */}
        <section className="admin-hero-section">
          <div className="admin-carousel-container">
            <div className="admin-carousel-wrapper">
              {carouselImages.map((image, index) => (
                <div
                  key={index}
                  className={`admin-carousel-slide ${index === currentSlide ? 'active' : ''}`}
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${image.url})`
                  }}
                >
                  <div className="admin-slide-content">
                    <h2 className="admin-slide-title">{image.title}</h2>
                    <p className="admin-slide-description">{image.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="admin-carousel-btn prev" onClick={prevSlide}>
              <span>‹</span>
            </button>
            <button className="admin-carousel-btn next" onClick={nextSlide}>
              <span>›</span>
            </button>
            
            <div className="admin-carousel-indicators">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  className={`admin-indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>

          <div className="admin-welcome-overlay">
            <div className="admin-welcome-card">
              <div className="admin-welcome-header">
                <h2>🎯 Welcome, Admin!</h2>
                <p className="admin-role-badge">System Administrator</p>
              </div>
              <p className="admin-welcome-text">
                Manage loan and subsidy requests, oversee farmer accounts, and maintain the agricultural finance ecosystem with powerful administrative tools.
              </p>
              <div className="admin-quick-actions">
                <Link to="/approve_requests" className="admin-action-btn primary">
                  Review Requests
                </Link>
                <Link to="/farmer_management" className="admin-action-btn secondary">
                  Manage Farmers
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="admin-stats-section">
          <div className="admin-container">
            <h3 className="admin-section-title">Administrative Overview</h3>
            <div className="admin-stats-grid">
              {adminStats.map((stat, index) => (
                <div key={index} className={`admin-stat-card ${stat.color}`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="admin-stat-icon">{stat.icon}</div>
                  <div className="admin-stat-content">
                    <h4 className="admin-stat-value">{stat.value}</h4>
                    <p className="admin-stat-label">{stat.label}</p>
                    <span className="admin-stat-trend">+{stat.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Activity Section */}
        <section className="admin-activity-section">
          <div className="admin-container">
            <h3 className="admin-section-title">Recent Activities</h3>
            <div className="admin-activity-grid">
              <div className="admin-activity-card">
                <h4 className="admin-activity-title">Latest Actions</h4>
                <div className="admin-activity-list">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="admin-activity-item">
                      <div className="admin-activity-info">
                        <span className="admin-activity-type">{activity.type}</span>
                        <span className="admin-activity-farmer">{activity.farmer}</span>
                        <span className="admin-activity-amount">{activity.amount}</span>
                      </div>
                      <span className="admin-activity-time">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="admin-quick-stats">
                <h4 className="admin-stats-title">Quick Stats</h4>
                <div className="admin-mini-stats">
                  <div className="admin-mini-stat">
                    <span className="admin-mini-icon">📊</span>
                    <div>
                      <p className="admin-mini-label">Success Rate</p>
                      <p className="admin-mini-value">96.8%</p>
                    </div>
                  </div>
                  <div className="admin-mini-stat">
                    <span className="admin-mini-icon">⏱️</span>
                    <div>
                      <p className="admin-mini-label">Avg. Processing</p>
                      <p className="admin-mini-value">2.3 days</p>
                    </div>
                  </div>
                  <div className="admin-mini-stat">
                    <span className="admin-mini-icon">💼</span>
                    <div>
                      <p className="admin-mini-label">Active Cases</p>
                      <p className="admin-mini-value">342</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Management Tools */}
        <section className="admin-tools-section">
          <div className="admin-container">
            <h3 className="admin-section-title">Management Tools</h3>
            <div className="admin-tools-grid">
              <div className="admin-tool-card">
                <div className="admin-tool-icon">📋</div>
                <h4>Request Management</h4>
                <p>Review and approve loan and subsidy applications from farmers.</p>
                <Link to="/approve_requests" className="admin-tool-btn">Access Tool</Link>
              </div>
              <div className="admin-tool-card">
                <div className="admin-tool-icon">👥</div>
                <h4>Farmer Profiles</h4>
                <p>Manage farmer accounts, verify documents, and update information.</p>
                <Link to="/farmer_management" className="admin-tool-btn">Access Tool</Link>
              </div>
              <div className="admin-tool-card">
                <div className="admin-tool-icon">📈</div>
                <h4>Analytics Dashboard</h4>
                <p>View detailed reports and insights on platform performance.</p>
                <Link to="/analytics" className="admin-tool-btn">Access Tool</Link>
              </div>
              <div className="admin-tool-card">
                <div className="admin-tool-icon">⚙️</div>
                <h4>System Settings</h4>
                <p>Configure platform settings, policies, and administrative preferences.</p>
                <Link to="/settings" className="admin-tool-btn">Access Tool</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="admin-footer">
        <div className="admin-container">
          <p>&copy; 2024 Agricultural Finance Admin Panel. Empowering administrative excellence. 🌟</p>
        </div>
      </footer>
    </div>
  );
}