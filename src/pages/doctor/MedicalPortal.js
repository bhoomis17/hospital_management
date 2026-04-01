import { useParams } from "react-router-dom";
import { useState } from "react";

function MedicalPortal() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("records");

  return (
    <div className="portal-container">
      <h2>Secure Medical Portal</h2>
      <p>Patient ID: {id}</p>

      <div className="toolbar">
        <button onClick={() => setActiveTab("records")}>Records</button>
        <button onClick={() => setActiveTab("scans")}>Scans</button>
        <button onClick={() => setActiveTab("prescriptions")}>Prescriptions</button>
        <button onClick={() => setActiveTab("surgery")}>Surgery History</button>
      </div>

      <div className="portal-content">
        {activeTab === "records" && (
          <div>
            <h3>Medical Records</h3>
            <p>Blood Group: O+</p>
            <p>Chronic Disease: Diabetes</p>
          </div>
        )}

        {activeTab === "scans" && (
          <div>
            <h3>Scan Reports</h3>
            <p>CT Scan - Normal</p>
            <p>MRI - No abnormalities</p>
          </div>
        )}

        {activeTab === "prescriptions" && (
          <div>
            <h3>Prescription History</h3>
            <p>Metformin - 500mg</p>
            <p>Vitamin D</p>
          </div>
        )}

        {activeTab === "surgery" && (
          <div>
            <h3>Surgery History</h3>
            <p>Appendix Removal - 2018</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MedicalPortal;
