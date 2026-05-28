import { useNavigate } from "react-router-dom";

function AdminDashboard() {

  const navigate = useNavigate();

  return (
    <div>

      <div className="navbar">
        <img src="/logo.png" alt="logo" />
        Admin Dashboard
      </div>

      <div className="dashboard-bg">

        <div
          className="back-link"
          onClick={() => navigate(-1)}
        >
          ← Back
        </div>

        <div className="dashboard-container">

          <div className="dashboard-box">

            <h2>Welcome Admin</h2>

            <button onClick={() => navigate("/add-doctor")}>
              Add Doctor
            </button>

            <button onClick={() => navigate("/register")}>
              Add Patient
            </button>

            <button onClick={() => navigate("/book-appointment")}>
              Book Appointment
            </button>

            <button onClick={() => navigate("/appointments")}>
              View Appointments
            </button>

            <button onClick={() => navigate("/login")}>
              Logout
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;