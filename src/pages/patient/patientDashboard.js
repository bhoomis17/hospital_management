import { useState } from "react";
import { useLocation } from "react-router-dom";

function PatientDashboard() {
  const location = useLocation();
  const patientId = location.state?.patientId;

  const [bloodGroup, setBloodGroup] = useState("");
  const [allergies, setAllergies] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const handleSave = () => {
    if (!patientId) {
      setMessage("❌ Patient ID missing");
      return;
    }

    const newPatient = {
      id: patientId,
      bloodGroup,
      allergies,
      contact,
    };

    const existing = JSON.parse(localStorage.getItem("patients")) || [];

    // update if already exists
    const updated = existing.filter((p) => p.id !== patientId);
    updated.push(newPatient);

    localStorage.setItem("patients", JSON.stringify(updated));

    setMessage("✅ Data saved successfully!");
  };

  return (
    <div className="card">
      <h2>Patient Dashboard</h2>

      <p><strong>Your ID:</strong> {patientId}</p>

      <input
        placeholder="Blood Group"
        value={bloodGroup}
        onChange={(e) => setBloodGroup(e.target.value)}
      />

      <input
        placeholder="Allergies"
        value={allergies}
        onChange={(e) => setAllergies(e.target.value)}
      />

      <input
        placeholder="Emergency Contact"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
      />

      <button onClick={handleSave}>Save Data</button>

      {message && <p style={{ color: "green" }}>{message}</p>}
    </div>
  );
}

export default PatientDashboard;