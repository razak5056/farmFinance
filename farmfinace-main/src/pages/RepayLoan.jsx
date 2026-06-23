import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import '../styles/RepayLoan.css';

const stripePromise = loadStripe("pk_test_51RkQHRPwQBj3yYcOqSFoNZgZsbM9YS56S3wsKGI45ymVZAVVk2eFBYw2huf2nMtLQrUbhXsCzbZLB4O2mcSA8ENs007gay8Apq");

export default function RepayLoan() {
  const location = useLocation();
  const email = location.state?.email;
  console.log("Email from state:", email);
  const [amount, setAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) {
      alert("Enter a valid amount");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`https://hackathan-farmerloan-backend.onrender.com/create-checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, amount }),
      });
      const data = await res.json();

      const stripe = await stripePromise;
      await stripe.redirectToCheckout({ sessionId: data.id });
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    } finally {
      setIsLoading(false);
    }
  };

  const quickAmounts = [1000, 5000, 10000, 25000, 50000];

  return (
    <div className="repay-loan-page">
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
            <h4>Loan Repayment</h4>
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
            <Link to="/track_requests" state={{ email }} className="nav-link">
              <span className="link-icon">📊</span>
              Track Requests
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
          {/* Header Section */}
          <div className="page-header">
            <div className="header-content">
              <h1 className="page-title">
                <span className="title-icon">💳</span>
                Repay Your Loan
              </h1>
              <p className="page-subtitle">
                Make secure payments for your agricultural loans
              </p>
              <div className="user-info">
                <span className="user-label">Logged in as:</span>
                <span className="user-email">{email}</span>
              </div>
            </div>
          </div>

          {/* Payment Form Section */}
          <div className="payment-section">
            <div className="payment-container">
              <div className="payment-card">
                <div className="card-header">
                  <h2 className="card-title">
                    <span className="card-icon">💰</span>
                    Payment Details
                  </h2>
                  <p className="card-subtitle">Enter the amount you want to repay</p>
                </div>

                <form onSubmit={handlePayment} className="payment-form">
                  {/* Amount Input */}
                  <div className="form-group">
                    <label htmlFor="amount" className="form-label">
                      <span className="label-icon"></span>
                      Repayment Amount
                    </label>
                    <div className="input-wrapper">
                      <span className="currency-symbol"></span>
                      <input
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount to repay"
                        className="amount-input"
                        min="1"
                        step="1"
                        required
                      />
                    </div>
                  </div>

                  {/* Quick Amount Selection */}
                  <div className="quick-amounts">
                    <p className="quick-amounts-label">Quick amounts:</p>
                    <div className="quick-amounts-grid">
                      {quickAmounts.map((quickAmount) => (
                        <button
                          key={quickAmount}
                          type="button"
                          className={`quick-amount-btn ${amount == quickAmount ? 'active' : ''}`}
                          onClick={() => setAmount(quickAmount.toString())}
                        >
                          {quickAmount.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Payment Button */}
                  <button 
                    type="submit" 
                    className="payment-btn"
                    disabled={isLoading || !amount || amount <= 0}
                  >
                    {isLoading ? (
                      <span className="loading-content">
                        <span className="spinner"></span>
                        Processing...
                      </span>
                    ) : (
                      <span className="btn-content">
                        <span className="btn-icon">🔐</span>
                        Pay Now - {amount ? parseInt(amount).toLocaleString() : '0'}
                      </span>
                    )}
                  </button>
                </form>

                {/* Security Notice */}
                <div className="security-notice">
                  <div className="notice-icon">🔒</div>
                  <div className="notice-content">
                    <h4>Secure Payment</h4>
                    <p>Your payment is secured with 256-bit SSL encryption and processed through Stripe.</p>
                  </div>
                </div>
              </div>

              {/* Payment Info Card */}
              <div className="info-card">
                <h3 className="info-title">
                  <span className="info-icon">ℹ️</span>
                  Payment Information
                </h3>
                <div className="info-list">
                  <div className="info-item">
                    <span className="info-label">Processing Time:</span>
                    <span className="info-value">Instant</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Payment Methods:</span>
                    <span className="info-value">Card, UPI, Net Banking</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Transaction Fee:</span>
                    <span className="info-value">Free</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Receipt:</span>
                    <span className="info-value">Email confirmation sent</span>
                  </div>
                </div>

                <div className="support-section">
                  <h4 className="support-title">Need Help?</h4>
                  <p className="support-text">
                    Contact our support team for assistance with loan repayments.
                  </p>
                  <div className="support-contact">
                    <span>📞 1800-XXX-XXXX</span>
                    <span>📧 support@agrifinance.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Agricultural Finance Platform. Secure payments for sustainable farming. 🌱</p>
        </div>
      </footer>
    </div>
  );
}