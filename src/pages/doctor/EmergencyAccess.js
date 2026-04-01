import { useState } from "react";

function EmergencyAccess() {
  const [searchId, setSearchId] = useState("");
  const [patient, setPatient] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = () => {
    const data = JSON.parse(localStorage.getItem("patients")) || [];

    const found = data.find((p) => p.id === searchId);

    if (found) {
      setPatient(found);
      setError("");
    } else {
      setPatient(null);
      setError("❌ Patient not found");
    }
  };

  return (
    <div className="card">
      <h2>Emergency Access</h2>

      <input
        placeholder="Enter Patient ID"
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {patient && (
        <div style={{ marginTop: "20px" }}>
          <p><strong>Blood Group:</strong> {patient.bloodGroup}</p>
          <p><strong>Allergies:</strong> {patient.allergies}</p>
          <p><strong>Contact:</strong> {patient.contact}</p>
        </div>
      )}
    </div>
  );
}

export default EmergencyAccess;