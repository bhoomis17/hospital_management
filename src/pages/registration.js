import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const [role, setRole] = useState("patient");
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate("/", {
  state: { message: "Registration successful" }
});
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>

        <div className="role-buttons">
          <button
            className={role === "patient" ? "active-role" : ""}
            onClick={() => setRole("patient")}
          >
            Patient
          </button>

          <button
            className={role === "doctor" ? "active-role" : ""}
            onClick={() => setRole("doctor")}
          >
            Doctor
          </button>
        </div>

        <input placeholder="Full Name" />
        <input placeholder="Email" />
        <input type="password" placeholder="Password" />

        {role === "doctor" && (
          <input placeholder="Medical License Number" />
        )}

        <button className="primary-auth-btn" onClick={handleRegister}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;