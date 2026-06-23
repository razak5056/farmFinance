import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { applyLoan } from "../apis/apis";
import "../styles/ApplyLoan.css";

export default function ApplyLoan() {
  const location = useLocation();
  const email = location.state?.email;
  const navigate = useNavigate();
  const [form, setForm] = useState({
    loanAmount: "",
    purpose: "",
    aadharNumber: "",
    rationCardNumber: "",
    bankAccountNumber: "",
  });
  const [files, setFiles] = useState({
    passbookFile: null,
    landProofFile: null,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      alert("Email not found. Please login again.");
      return;
    }
    const fd = new FormData();
    fd.append("email", email);
    fd.append("loanAmount", form.loanAmount);
    fd.append("purpose", form.purpose);
    fd.append("aadharNumber", form.aadharNumber);
    fd.append("rationCardNumber", form.rationCardNumber);
    fd.append("bankAccountNumber", form.bankAccountNumber);
    fd.append("passbookFile", files.passbookFile);
    fd.append("landProofFile", files.landProofFile);

    try {
      const response = await applyLoan(fd);
      alert(response.message || "Loan request submitted!");
      setForm({ 
        loanAmount: "", 
        purpose: "", 
        aadharNumber: "", 
        rationCardNumber: "", 
        bankAccountNumber: "" 
      });
      setFiles({ passbookFile: null, landProofFile: null });
      navigate("/farmer_dashboard");
    } catch (err) {
      console.error("Error applying loan", err);
      alert("Failed to apply loan");
    }
  };

  return (
    <div className="apply-loan-container">
      <div className="apply-loan-card">
        <div className="form-header">
          <div className="header-icon">
            🌾
          </div>
          <h2>Apply for Agricultural Loan</h2>
          <p>Empowering your farming journey with financial support</p>
        </div>
        
        <form onSubmit={handleSubmit} className="loan-form">
          <div className="form-group">
            <label htmlFor="loanAmount">Loan Amount (₹)</label>
            <input 
              type="number" 
              id="loanAmount"
              name="loanAmount" 
              value={form.loanAmount} 
              onChange={handleChange} 
              placeholder="Enter loan amount"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="purpose">Purpose of Loan</label>
            <select 
              id="purpose"
              name="purpose" 
              value={form.purpose} 
              onChange={handleChange}
              required
            >
              <option value="">Select Purpose</option>
              <option value="Seeds">Seeds</option>
              <option value="Machinery">Machinery</option>
              <option value="Irrigation">Irrigation</option>
              <option value="Cattle">Cattle</option>
              <option value="Fertilizers">Fertilizers</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="aadharNumber">Aadhaar Number</label>
            <input 
              type="text" 
              id="aadharNumber"
              name="aadharNumber" 
              value={form.aadharNumber} 
              onChange={handleChange} 
              placeholder="Enter Aadhaar Number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="rationCardNumber">Ration Card Number</label>
            <input 
              type="text" 
              id="rationCardNumber"
              name="rationCardNumber" 
              value={form.rationCardNumber} 
              onChange={handleChange} 
              placeholder="Enter Ration Card Number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="bankAccountNumber">Bank Account Number</label>
            <input 
              type="text" 
              id="bankAccountNumber"
              name="bankAccountNumber" 
              value={form.bankAccountNumber} 
              onChange={handleChange} 
              placeholder="Enter Bank Account Number"
              required
            />
          </div>

          <div className="form-group file-group">
            <label htmlFor="passbookFile">Upload Passbook Copy</label>
            <input 
              type="file" 
              id="passbookFile"
              name="passbookFile" 
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              required
            />
            <span className="file-info">Accepted formats: PDF, JPG, PNG</span>
          </div>

          <div className="form-group file-group">
            <label htmlFor="landProofFile">Upload Land Proof</label>
            <input 
              type="file" 
              id="landProofFile"
              name="landProofFile" 
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              required
            />
            <span className="file-info">Accepted formats: PDF, JPG, PNG</span>
          </div>

          <button type="submit" className="submit-btn">
            <span>Apply for Loan</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}