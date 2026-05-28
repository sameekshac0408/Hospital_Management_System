import { useNavigate } from "react-router-dom";

function AddPatient() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-bg">
      <div className="navbar">
        <img src="/logo.png" alt="logo" />
        Add Patient 🧑‍⚕️
      </div>

      <div
        className="back-link"
        onClick={() => navigate("/admin")}
        style={{
          position: "absolute",
          top: "70px",
          left: "20px",
          color: "black",
          cursor: "pointer"
        }}
      >
        ← Back
      </div>

      <div className="dashboard-container">
        <div className="dashboard-box">
          <h2>Add Patient</h2>

          <button onClick={() => navigate("/register")}>
            Register Patient
          </button>

          <button onClick={() => navigate("/patient")}>
            Patient Dashboard
          </button>
          <button onClick={() => navigate("/login")}>
  Logout
</button>
        </div>
      </div>
    </div>
  );
}

export default AddPatient;