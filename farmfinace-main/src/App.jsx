import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import FarmerDashboard from "./pages/FarmerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ApplyLoan from "./pages/ApplyLoan";
import ApproveLoan from "./pages/ApproveLoan";
import TrackRequests from "./pages/TrackRequests";
import ApplySubsidy from "./pages/ApplySubsidy";
import RepayLoan from "./pages/RepayLoan";
import Chatbot from "./pages/Chatbot";

function App() {
  return (

      <Routes>
        
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/farmer_dashboard" element={<FarmerDashboard />} />
        <Route path="/admin_dashboard" element={<AdminDashboard />} />
        <Route path="/apply_loan" element={<ApplyLoan />} />
        <Route path="/repay_loan" element={<RepayLoan />} />
        <Route path="/apply_subsidy" element={<ApplySubsidy />} />
        <Route path="/approve_requests" element={<ApproveLoan/>} />
        <Route path="/track_requests" element={<TrackRequests/>} />
        <Route path="/chatbot" element={<Chatbot/>} />
        
      </Routes>
  
  );
}

export default App;
