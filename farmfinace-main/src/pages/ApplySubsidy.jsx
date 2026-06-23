import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { applySubsidy } from "../apis/apis";
import "../styles/ApplySubsidy.css";

export default function ApplySubsidy() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;
  const [form, setForm] = useState({
    amount: "",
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
    fd.append("amount", form.amount);
    fd.append("purpose", form.purpose);
    fd.append("aadharNumber", form.aadharNumber);
    fd.append("rationCardNumber", form.rationCardNumber);
    fd.append("bankAccountNumber", form.bankAccountNumber);
    fd.append("passbookFile", files.passbookFile);
    fd.append("landProofFile", files.landProofFile);

    try {
      const response = await applySubsidy(fd);
      alert(response.message || "Subsidy request submitted!");
      setForm({ 
        amount: "", 
        purpose: "", 
        aadharNumber: "", 
        rationCardNumber: "", 
        bankAccountNumber: "" 
      });
      setFiles({ passbookFile: null, landProofFile: null });
      navigate("/farmer_dashboard");
    } catch (err) {
      console.error("Error applying subsidy", err);
      alert("Failed to apply subsidy");
    }
  };

  return (
    <div className="apply-subsidy-container">
      <div className="apply-subsidy-card">
        <div className="form-header">
          <div className="header-icon">
            💰
          </div>
          <h2>Apply for Agricultural Subsidy</h2>
          <p>Get financial support for your farming needs</p>
        </div>
        
        <form onSubmit={handleSubmit} className="subsidy-form">
          <div className="form-group">
            <label htmlFor="amount">Subsidy Amount (₹)</label>
            <input 
              type="number" 
              id="amount"
              name="amount" 
              value={form.amount} 
              onChange={handleChange} 
              placeholder="Enter subsidy amount"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="purpose">Purpose of Subsidy</label>
            <select 
              id="purpose"
              name="purpose" 
              value={form.purpose} 
              onChange={handleChange}
              required
            >
              <option value="">Select Purpose</option>
              <option value="Seeds">Seeds</option>
              <option value="Fertilizers">Fertilizers</option>
              <option value="Equipment">Equipment</option>
              <option value="Irrigation">Irrigation</option>
              <option value="Cattle">Cattle</option>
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
            <span>Apply for Subsidy</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}