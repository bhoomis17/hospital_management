import { useNavigate } from "react-router-dom";
import "../../App.css";   // IMPORTANT PATH

function DoctorLogin() {
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Doctor Login</h2>

        <input placeholder="Enter Doctor ID" />
        <input type="password" placeholder="Password" />

        <button
          className="primary-auth-btn"
          onClick={() => navigate("/doctor/dashboard")}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default DoctorLogin;