import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPendingLoans, updateLoanStatus } from "../apis/apis";
import "../styles/ApproveLoan.css";

export default function ApproveLoan() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processingId, setProcessingId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  // Fetch pending loans on component mount
  useEffect(() => {
    fetchLoans();
  }, []);

  async function fetchLoans() {
    try {
      setLoading(true);
      setError(null);
      const data = await getPendingLoans();
      console.log("Loan data received:", data);
      
      // Handle different response formats
      setLoans(Array.isArray(data) ? data : data?.data || []);
    } catch (err) {
      console.error("Error fetching loans:", err);
      setError(`Failed to fetch pending loans: ${err.message || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  }

  // Handle Approve or Reject
  async function handleStatus(loanId, status) {
    try {
      setProcessingId(loanId);
      await updateLoanStatus({ loanId, status });
      
      // Show success message
      const statusText = status === 'APPROVED' ? 'approved' : 'rejected';
      
      // Update the local state immediately for better UX
      setLoans(prevLoans => 
        prevLoans.filter(loan => loan.id !== loanId)
      );
      
      // Show success notification
      showNotification(`Loan ${statusText} successfully!`, 'success');
      
      // Refresh the list to get updated data
      setTimeout(fetchLoans, 1000);
      
    } catch (err) {
      console.error("Error updating loan status:", err);
      showNotification("Failed to update loan status", 'error');
    } finally {
      setProcessingId(null);
    }
  }

  const showNotification = (message, type) => {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 2rem;
      border-radius: 10px;
      color: white;
      font-weight: bold;
      z-index: 1000;
      animation: slideInRight 0.3s ease-out;
      background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)'};
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease-in';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  };

  const formatAmount = (amount) => {
    if (!amount) return 'N/A';
    return `₹${parseInt(amount).toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getUrgencyLevel = (date) => {
    if (!date) return 'normal';
    const daysSinceApplication = Math.floor((new Date() - new Date(date)) / (1000 * 60 * 60 * 24));
    if (daysSinceApplication > 7) return 'urgent';
    if (daysSinceApplication > 3) return 'medium';
    return 'normal';
  };

  const filteredAndSortedLoans = loans
    .filter(loan => {
      if (filter === 'all') return true;
      if (filter === 'urgent') return getUrgencyLevel(loan.createdAt || loan.date) === 'urgent';
      if (filter === 'high-amount') return parseInt(loan.amount || 0) > 50000;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'amount') return (parseInt(b.amount) || 0) - (parseInt(a.amount) || 0);
      if (sortBy === 'date') return new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0);
      return 0;
    });

  if (loading) {
    return (
      <div className="approve-loan-page">
        <div className="bg-animation">
          <div className="leaf leaf1">🍃</div>
          <div className="leaf leaf2">🌿</div>
          <div className="leaf leaf3">🍀</div>
        </div>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <h2>Loading loan requests...</h2>
          <p>Please wait while we fetch pending applications</p>
        </div>
      </div>
    );
  }

  return (
    <div className="approve-loan-page">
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
            <h4>Admin Panel</h4>
          </div>
          <div className="nav-links">
            <Link to="/admin_dashboard" className="nav-link">
              <span className="link-icon">🏠</span>
              Dashboard
            </Link>
            <Link to="/approve_subsidy" className="nav-link">
              <span className="link-icon">🎯</span>
              Approve Subsidies
            </Link>
            <Link to="/reports" className="nav-link">
              <span className="link-icon">📊</span>
              Reports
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
                <span className="title-icon">⚖️</span>
                Loan Approval Center
              </h1>
              <p className="page-subtitle">
                Review and approve pending loan applications from farmers
              </p>
              <div className="stats-summary">
                <div className="stat-item">
                  <span className="stat-number">{loans.length}</span>
                  <span className="stat-label">Pending Requests</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">
                    {loans.filter(l => getUrgencyLevel(l.createdAt || l.date) === 'urgent').length}
                  </span>
                  <span className="stat-label">Urgent (7+ days)</span>
                </div>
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
                  <button onClick={fetchLoans} className="retry-btn">
                    🔄 Try Again
                  </button>
                </div>
              </div>
            </div>
          )}

          {!error && (
            <>
              {/* Controls Section */}
              <div className="controls-section">
                <div className="controls-card">
                  <div className="filter-section">
                    <label htmlFor="filter">Filter:</label>
                    <select
                      id="filter"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      className="filter-select"
                    >
                      <option value="all">All Requests</option>
                      <option value="urgent">Urgent (7+ days)</option>
                      <option value="high-amount">High Amount (₹50K+)</option>
                    </select>
                  </div>

                  <div className="sort-section">
                    <label htmlFor="sort">Sort by:</label>
                    <select
                      id="sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="sort-select"
                    >
                      <option value="date">Latest First</option>
                      <option value="amount">Highest Amount</option>
                    </select>
                  </div>

                  <button onClick={fetchLoans} className="refresh-btn">
                    <span className="refresh-icon">🔄</span>
                    Refresh
                  </button>
                </div>
              </div>

              {/* Loans Section */}
              <div className="loans-section">
                {filteredAndSortedLoans.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">📋</div>
                    <h3>No Pending Loan Requests</h3>
                    <p>
                      {loans.length === 0 
                        ? "All loan applications have been processed."
                        : "No requests match your current filter."}
                    </p>
                    {loans.length > 0 && (
                      <button onClick={() => setFilter('all')} className="empty-action-btn">
                        Show All Requests
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="table-container">
                    <div className="table-header">
                      <h2 className="table-title">
                        <span className="table-icon">📋</span>
                        Pending Applications ({filteredAndSortedLoans.length})
                      </h2>
                    </div>
                    
                    <div className="table-wrapper">
                      <table className="loans-table">
                        <thead>
                          <tr>
                            <th>Farmer Details</th>
                            <th>Loan Amount</th>
                            <th>Purpose</th>
                            <th>Applied Date</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredAndSortedLoans.map((loan) => {
                            const urgency = getUrgencyLevel(loan.createdAt || loan.date);
                            return (
                              <tr key={loan.id} className={`table-row urgency-${urgency}`}>
                                <td className="farmer-details">
                                  <div className="farmer-info">
                                    <span className="farmer-email">{loan.farmerEmail || 'N/A'}</span>
                                    <span className="farmer-id">ID: #{loan.id}</span>
                                  </div>
                                </td>
                                
                                <td className="loan-amount">
                                  <span className="amount-value">
                                    {formatAmount(loan.amount)}
                                  </span>
                                </td>
                                
                                <td className="loan-purpose">
                                  {loan.purpose || 'Not specified'}
                                </td>
                                
                                <td className="application-date">
                                  {formatDate(loan.createdAt || loan.date)}
                                </td>
                                
                                <td className="priority">
                                  <span className={`priority-badge priority-${urgency}`}>
                                    {urgency === 'urgent' && '🔴 Urgent'}
                                    {urgency === 'medium' && '🟡 Medium'}
                                    {urgency === 'normal' && '🟢 Normal'}
                                  </span>
                                </td>
                                
                                <td className="loan-status">
                                  <span className="status-badge status-pending">
                                    {loan.status || 'PENDING'}
                                  </span>
                                </td>
                                
                                <td className="actions">
                                  <div className="action-buttons">
                                    <button
                                      className="approve-btn"
                                      onClick={() => handleStatus(loan.id, "APPROVED")}
                                      disabled={processingId === loan.id}
                                      title="Approve Loan"
                                    >
                                      {processingId === loan.id ? (
                                        <span className="processing">⏳</span>
                                      ) : (
                                        <span>✅ Approve</span>
                                      )}
                                    </button>
                                    
                                    <button
                                      className="reject-btn"
                                      onClick={() => handleStatus(loan.id, "REJECTED")}
                                      disabled={processingId === loan.id}
                                      title="Reject Loan"
                                    >
                                      {processingId === loan.id ? (
                                        <span className="processing">⏳</span>
                                      ) : (
                                        <span>❌ Reject</span>
                                      )}
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              {filteredAndSortedLoans.length > 0 && (
                <div className="quick-actions">
                  <div className="quick-actions-card">
                    <h3>Quick Actions</h3>
                    <div className="quick-buttons">
                      <button 
                        className="quick-btn approve-all"
                        onClick={() => {
                          if (window.confirm(`Approve all ${filteredAndSortedLoans.length} pending requests?`)) {
                            filteredAndSortedLoans.forEach(loan => {
                              setTimeout(() => handleStatus(loan.id, "APPROVED"), Math.random() * 1000);
                            });
                          }
                        }}
                      >
                        ✅ Approve All Visible
                      </button>
                      
                      <button 
                        className="quick-btn view-urgent"
                        onClick={() => setFilter('urgent')}
                      >
                        🔍 View Urgent Only
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Agricultural Finance Platform. Administrative Dashboard. 🌱</p>
        </div>
      </footer>
    </div>
  );
}