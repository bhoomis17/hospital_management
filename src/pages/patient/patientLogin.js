import { useNavigate } from "react-router-dom";
import "../../App.css";

function PatientLogin() {
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Patient Login</h2>

        <input placeholder="Enter Patient ID" />
        <input type="password" placeholder="Password" />

        <button
          className="primary-auth-btn"
          onClick={() => navigate("/patient/dashboard")}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default PatientLogin;