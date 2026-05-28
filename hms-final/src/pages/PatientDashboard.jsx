import { useNavigate } from "react-router-dom";

function PatientDashboard() {

  const navigate = useNavigate();

  return (

    <div>

      {/* NAVBAR */}
      <div className="navbar">
        <img src="/logo.png" alt="logo" />
        Patient Dashboard
      </div>

      {/* BACKGROUND */}
      <div className="dashboard-bg">

        <div className="dashboard-container">

          <div className="dashboard-box">

            <h2>Welcome Patient</h2>

            <button
              onClick={() => navigate("/appointments")}
            >
              View Appointments
            </button>

            <button
              onClick={() => navigate("/my-prescriptions")}
            >
              My Prescriptions
            </button>

            <button
              onClick={() => {
                localStorage.clear();
                navigate("/login");
              }}
            >
              Logout
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default PatientDashboard;