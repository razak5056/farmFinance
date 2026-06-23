import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { postSignup } from "../apis/apis";
import "../styles/Signup.css"; // Import the CSS file

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSignup(e) {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await postSignup(form);
      alert("Signup successful! You can now login.");
      navigate("/");
    } catch (err) {
      alert("Error during signup");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="signup-container">
      {/* Background overlay */}
      <div className="background-overlay">
        <div className="background-gradient"></div>
      </div>

      {/* Decorative elements */}
      <div className="decoration-1"></div>
      <div className="decoration-2"></div>
      <div className="decoration-3"></div>

      <div className="signup-card">
        {/* Header with farming icon */}
        <div className="signup-header">
          <div className="icon-container">
            <svg viewBox="0 0 24 24">
              <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z"/>
              <path d="M12 17L10.5 20.5L7 19L10.5 17.5L12 14L13.5 17.5L17 19L13.5 20.5L12 17Z"/>
            </svg>
          </div>
          <h2 className="signup-title">Join Our Farm</h2>
          <p className="signup-subtitle">Empowering agriculture through digital innovation</p>
        </div>

        <form onSubmit={handleSignup} className="signup-form">
          <div className="input-group">
            <div className="input-container">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="input-field"
                required
                disabled={isLoading}
              />
              <svg className="input-icon" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
            </div>

            <div className="input-container">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="input-field"
                required
                disabled={isLoading}
              />
              <svg className="input-icon" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
              </svg>
            </div>
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={isLoading}
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="signup-footer">
          <p className="footer-text">
            Already growing with us?{" "}
            <Link to="/" className="signin-link">
              Sign In
            </Link>
          </p>
        </div>

        {/* Trust indicators */}
        <div className="trust-section">
          <div className="trust-indicators">
            <div className="trust-item">
              <div className="trust-dot"></div>
              <span>Secure</span>
            </div>
            <div className="trust-item">
              <div className="trust-dot"></div>
              <span>Trusted</span>
            </div>
            <div className="trust-item">
              <div className="trust-dot"></div>
              <span>Agricultural Focus</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}