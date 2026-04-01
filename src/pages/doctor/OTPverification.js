import React, { useState } from "react";

function OTPverification({ onSuccess }) {

  const [otp, setOtp] = useState("");
  const correctOtp = "123456";

  const handleVerify = () => {
    if (otp === correctOtp) {
      alert("OTP Verified Successfully!");
      onSuccess();
    } else {
      alert("Invalid OTP. Try again.");
    }
  };

  return (
    <div className="otp-wrapper">
      <div className="otp-container">
        <h2>OTP Verification</h2>

        <p>Enter the 6-digit OTP to access Full Medical Records.</p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button onClick={handleVerify}>Verify OTP</button>
      </div>
    </div>
  );
}

export default OTPverification;
