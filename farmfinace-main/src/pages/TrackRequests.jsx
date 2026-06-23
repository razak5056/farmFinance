import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { getMyLoans, getMySubsidies } from "../apis/apis";
import '../styles/TrackRequests.css';

export default function TrackRequests() {
  const location = useLocation();
  const email = location.state?.email;
  const [loans, setLoans] = useState([]);
  const [subsidies, setSubsidies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('loans');

  useEffect(() => {
    console.log("TrackRequests mounted, email:", email); // Debug log
    if (!email) {
      setError("No email found. Please login again.");
      setLoading(false);
      return;
    }
    fetchRequests();
  }, [email]);

  async function fetchRequests() {
    console.log("Fetching requests for email:", email); // Debug log
    try {
      setLoading(true);
      setError(null);
      
      // Fetch both loans and subsidies
      const [loanData, subsidyData] = await Promise.all([
        getMyLoans(email),
        getMySubsidies(email)
      ]);

      console.log("Loan data received:", loanData); // Debug log
      console.log("Subsidy data received:", subsidyData); // Debug log

      // Handle different response formats
      setLoans(Array.isArray(loanData) ? loanData : loanData?.data || []);
      setSubsidies(Array.isArray(subsidyData) ? subsidyData : subsidyData?.data || []);
      
    } catch (err) {
      console.error("Error fetching requests:", err);
      setError(`Failed to fetch your requests: ${err.message || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  }

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'status-approved';
      case 'pending':
        return 'status-pending';
      case 'rejected':
        return 'status-rejected';
      default:
        return 'status-unknown';
    }
  };

  const formatAmount = (amount) => {
    if (!amount) return 'N/A';
    return `₹${parseInt(amount).toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  if (loading) {
    return (
      <div className="track-requests-page">
        <div className="bg-animation">
          <div className="leaf leaf1">🍃</div>
          <div className="leaf leaf2">🌿</div>
          <div className="leaf leaf3">🍀</div>
        </div>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <h2>Loading your requests...</h2>
          <p>Please wait while we fetch your data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="track-requests-page">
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
            <h4>Track Requests</h4>
          </div>
          <div className="nav-links">
            <Link to="/farmer_dashboard" state={{ email }} className="nav-link">
              <span className="link-icon">🏠</span>
              Dashboard
            </Link>
            <Link to="/apply_loan" state={{ email }} className="nav-link">
              <span className="link-icon">💰</span>
              Apply Loan
            </Link>
            <Link to="/repay_loan" state={{ email }} className="nav-link">
              <span className="link-icon">💳</span>
              Repay Loan
            </Link>
            <Link to="/chatbot" state={{ email }} className="nav-link">
              <span className="link-icon">🤖</span>
              Chatbot
            </Link>
            <Link to="/" className="nav-link logout">
              <span className="link-icon">🚪</span>
              Logout
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Page Header */}
          <div className="page-header">
            <div className="header-content">
              <h1 className="page-title">
                <span className="title-icon">📊</span>
                Track Your Requests
              </h1>
              <p className="page-subtitle">
                Monitor the status of your loan and subsidy applications
              </p>
              <div className="user-info">
                <span className="user-label">Account:</span>
                <span className="user-email">{email}</span>
              </div>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="error-container">
              <div className="error-card">
                <span className="error-icon">⚠️</span>
                <div className="error-content">
                  <h3>Error Loading Data</h3>
                  <p>{error}</p>
                  <button onClick={fetchRequests} className="retry-btn">
                    🔄 Try Again
                  </button>
                </div>
              </div>
            </div>
          )}

          {!error && (
            <>
              {/* Tab Navigation */}
              <div className="tab-navigation">
                <button
                  className={`tab-btn ${activeTab === 'loans' ? 'active' : ''}`}
                  onClick={() => setActiveTab('loans')}
                >
                  <span className="tab-icon">💰</span>
                  Loan Requests ({loans.length})
                </button>
                <button
                  className={`tab-btn ${activeTab === 'subsidies' ? 'active' : ''}`}
                  onClick={() => setActiveTab('subsidies')}
                >
                  <span className="tab-icon">🎯</span>
                  Subsidy Requests ({subsidies.length})
                </button>
              </div>

              {/* Content Section */}
              <div className="content-section">
                {activeTab === 'loans' && (
                  <div className="loans-section">
                    <div className="section-header">
                      <h2 className="section-title">
                        <span className="section-icon">💰</span>
                        Your Loan Applications
                      </h2>
                      <button onClick={fetchRequests} className="refresh-btn">
                        <span className="refresh-icon">🔄</span>
                        Refresh
                      </button>
                    </div>

                    {loans.length === 0 ? (
                      <div className="empty-state">
                        <div className="empty-icon">📄</div>
                        <h3>No Loan Requests Found</h3>
                        <p>You haven't applied for any loans yet.</p>
                        <Link to="/apply_loan" state={{ email }} className="empty-action-btn">
                          Apply for Loan
                        </Link>
                      </div>
                    ) : (
                      <div className="table-container">
                        <div className="table-wrapper">
                          <table className="requests-table">
                            <thead>
                              <tr>
                                <th>Loan ID</th>
                                <th>Amount</th>
                                <th>Purpose</th>
                                <th>Applied Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {loans.map((loan, index) => (
                                <tr key={loan.id || index} className="table-row">
                                  <td className="loan-id">#{loan.id || 'N/A'}</td>
                                  <td className="amount">{formatAmount(loan.amount)}</td>
                                  <td className="purpose">{loan.purpose || 'N/A'}</td>
                                  <td className="date">{formatDate(loan.createdAt || loan.date)}</td>
                                  <td>
                                    <span className={`status-badge ${getStatusColor(loan.status)}`}>
                                      {loan.status || 'Unknown'}
                                    </span>
                                  </td>
                                  <td>
                                    <div className="action-buttons">
                                      <button className="view-btn" title="View Details">
                                        👁️
                                      </button>
                                      {loan.status?.toLowerCase() === 'approved' && (
                                        <Link to="/repay_loan" state={{ email }} className="repay-btn" title="Repay Loan">
                                          💳
                                        </Link>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'subsidies' && (
                  <div className="subsidies-section">
                    <div className="section-header">
                      <h2 className="section-title">
                        <span className="section-icon">🎯</span>
                        Your Subsidy Applications
                      </h2>
                      <button onClick={fetchRequests} className="refresh-btn">
                        <span className="refresh-icon">🔄</span>
                        Refresh
                      </button>
                    </div>

                    {subsidies.length === 0 ? (
                      <div className="empty-state">
                        <div className="empty-icon">📄</div>
                        <h3>No Subsidy Requests Found</h3>
                        <p>You haven't applied for any subsidies yet.</p>
                        <Link to="/apply_subsidy" state={{ email }} className="empty-action-btn">
                          Apply for Subsidy
                        </Link>
                      </div>
                    ) : (
                      <div className="table-container">
                        <div className="table-wrapper">
                          <table className="requests-table">
                            <thead>
                              <tr>
                                <th>Subsidy ID</th>
                                <th>Amount</th>
                                <th>Purpose</th>
                                <th>Applied Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {subsidies.map((subsidy, index) => (
                                <tr key={subsidy.id || index} className="table-row">
                                  <td className="subsidy-id">#{subsidy.id || 'N/A'}</td>
                                  <td className="amount">{formatAmount(subsidy.amount)}</td>
                                  <td className="purpose">{subsidy.purpose || 'N/A'}</td>
                                  <td className="date">{formatDate(subsidy.createdAt || subsidy.date)}</td>
                                  <td>
                                    <span className={`status-badge ${getStatusColor(subsidy.status)}`}>
                                      {subsidy.status || 'Unknown'}
                                    </span>
                                  </td>
                                  <td>
                                    <div className="action-buttons">
                                      <button className="view-btn" title="View Details">
                                        👁️
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Summary Cards */}
              <div className="summary-section">
                <div className="summary-cards">
                  <div className="summary-card loans-summary">
                    <div className="card-icon">💰</div>
                    <div className="card-content">
                      <h3>Total Loans</h3>
                      <p className="card-number">{loans.length}</p>
                      <span className="card-detail">
                        {loans.filter(l => l.status?.toLowerCase() === 'approved').length} Approved
                      </span>
                    </div>
                  </div>
                  <div className="summary-card subsidies-summary">
                    <div className="card-icon">🎯</div>
                    <div className="card-content">
                      <h3>Total Subsidies</h3>
                      <p className="card-number">{subsidies.length}</p>
                      <span className="card-detail">
                        {subsidies.filter(s => s.status?.toLowerCase() === 'approved').length} Approved
                      </span>
                    </div>
                  </div>
                  <div className="summary-card total-summary">
                    <div className="card-icon">📊</div>
                    <div className="card-content">
                      <h3>Total Applications</h3>
                      <p className="card-number">{loans.length + subsidies.length}</p>
                      <span className="card-detail">All time requests</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Agricultural Finance Platform. Tracking your financial journey. 🌱</p>
        </div>
      </footer>
    </div>
  );
}