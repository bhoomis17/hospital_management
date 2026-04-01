import React from "react";

function Fullmedicalrecord() {
  return (
    <div>
      <h2>Full Medical Record</h2>

      <div className="records-grid">

        <div className="record-card">
          <h3>Patient Information</h3>
          <p>Name: John Doe</p>
          <p>Age: 32</p>
          <p>Blood Group: O+</p>
        </div>

        <div className="record-card">
          <h3>Prescriptions</h3>
          <p>Metformin</p>
          <p>Vitamin D</p>
        </div>

        <div className="record-card">
          <h3>Lab Reports</h3>
          <p>Blood Test - Normal</p>
          <p>ECG - Stable</p>
        </div>

        <div className="record-card">
          <h3>Surgery History</h3>
          <p>Appendix Removal (2018)</p>
        </div>

      </div>
    </div>
  );
}

export default Fullmedicalrecord;

