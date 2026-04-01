import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { useState, useEffect } from "react";


/* Main Pages */
import MainPage from "./pages/MainPage";
import About from "./pages/about";
import Contact from "./pages/contact";
import Register from "./pages/registration";


/* Patient Pages */
import PatientLogin from "./pages/patient/patientLogin";
import PatientDashboard from "./pages/patient/patientDashboard";

/* Doctor Pages */
import DoctorLogin from "./pages/doctor/doctorLogin";
import DoctorDashboard from "./pages/doctor/doctorDashboard";
import EmergencyAccess from "./pages/doctor/EmergencyAccess";
import OTPVerification from "./pages/doctor/OTPverification";
import MedicalPortal from "./pages/doctor/MedicalPortal";
import FAQ from "./pages/faq";

function LoadingScreen() {
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      background: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      zIndex: 9999, fontFamily: "'Segoe UI', sans-serif"
    }}>
      <div style={{ fontSize: "52px", marginBottom: "16px" }}>🔑</div>
      <h1 style={{ fontSize: "36px", fontWeight: "800", color: "#0c4a6e", margin: "0 0 8px" }}>LifeKey</h1>
      <p style={{ color: "#0369a1", fontSize: "15px", marginBottom: "32px" }}>Securing your health identity...</p>
      <div style={{
        width: "180px", height: "5px", background: "#bae6fd",
        borderRadius: "10px", overflow: "hidden"
      }}>
        <div style={{
          height: "100%", background: "#0ea5e9", borderRadius: "10px",
          animation: "loadbar 1.8s ease forwards"
        }} />
      </div>
      <style>{`
        @keyframes loadbar {
          from { width: 0% }
          to { width: 100% }
        }
      `}</style>
    </div>
  );
}
function App() {
const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => setLoading(false), 2000);
  return () => clearTimeout(timer);
}, []);

if (loading) return <LoadingScreen />;  
  return (
    
    <Router>
      <Routes>
        {/* Home */}
        <Route path="/" element={<MainPage />} />
        
<Route path="/register" element={<Register />} />

<Route path="/faq" element={<FAQ />} />


        {/* Patient Routes */}
        <Route path="/patient/login" element={<PatientLogin />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />

        {/* Doctor Routes */}
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />

        {/* Emergency Access */}
        <Route path="/doctor/emergency/:id" element={<EmergencyAccess />} />

        {/* Full Record → OTP → Portal */}
        <Route path="/doctor/full/:id" element={<OTPVerification />} />
        <Route path="/doctor/portal/:id" element={<MedicalPortal />} />
      </Routes>
    </Router>
  );
}

export default App;




