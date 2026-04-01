import React, { useState } from "react";
import EmergencyAccess from "./EmergencyAccess";
import Fullmedicalrecord from "./Fullmedicalrecord";
import OTPverification from "./OTPverification";
import { useNavigate } from "react-router-dom";

function DoctorDashboard() {

  const [activeSection, setActiveSection] = useState("emergency");
  const [otpVerified, setOtpVerified] = useState(false);
  const navigate = useNavigate();

  const handleRecordsClick = () => {
    setActiveSection("otp");
    setOtpVerified(false);
  };

  const handleOtpSuccess = () => {
    setOtpVerified(true);
    setActiveSection("records");
  };

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>LifeKey</h2>

        <button onClick={() => setActiveSection("emergency")}>
          Emergency Access
        </button>

        <button onClick={handleRecordsClick}>
          Full Medical Records
        </button>

        <button
  onClick={() => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/");
    }
  }}
>
  Logout
</button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-content">
        {activeSection === "emergency" && <EmergencyAccess />}

        {activeSection === "otp" && (
          <OTPverification onSuccess={handleOtpSuccess} />
        )}

        {activeSection === "records" && otpVerified && (
          <Fullmedicalrecord />
        )}
      </main>

    </div>
  );
}

export default DoctorDashboard;


