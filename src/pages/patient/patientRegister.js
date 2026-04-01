import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [role, setRole] = useState("patient");
  const navigate = useNavigate();

  const handleRegister = () => {
    // You can later add backend logic here

    navigate("/", {
      state: {
        message: "Registered successfully. ID has been sent to your email.",
      },
    });
  };

  return (
    <div className="register-container">
  <div className="register-box">
        <h2>Register</h2>

        <div>
          <button
           className={`toggle-btn ${role === "patient" ? "active" : "inactive"}`}
            onClick={() => setRole("patient")}
          >
            Patient
          </button>

          <button
          className={`toggle-btn ${role === "doctor" ? "active" : "inactive"}`}
            onClick={() => setRole("doctor")}
          >
            Doctor
          </button>
        </div>

        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        {role === "doctor" && (
          <input type="text" placeholder="Medical License Number" />
        )}

        <button className="register-btn" onClick={handleRegister}>
          Register as {role}
        </button>
      </div>
    </div>
  );
}

export default Register;
