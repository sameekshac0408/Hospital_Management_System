import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyPrescriptions() {
  const navigate = useNavigate();

  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    const patient_id = localStorage.getItem("user_id");

    fetch(`http://localhost:5000/my-prescriptions/${patient_id}`)
      .then((res) => res.json())
      .then((data) => setPrescriptions(data))
      .catch((err) => console.log(err));
  }, []);

  return (
  <div className="dashboard-bg">

    {/* NAVBAR */}
    <div className="navbar">
      <img src="/logo.png" alt="logo" />
      My Prescriptions 💊
    </div>

    {/* BACK BUTTON */}
    <div
      className="back-link"
      onClick={() => navigate("/patient")}
      style={{
        position: "absolute",
        top: "20px",
        left: "20px",
        cursor: "pointer",
        color: "black"
      }}
    >
      ← Back
    </div>

    {/* CENTER BOX */}
    <div className="dashboard-container">
      <div className="dashboard-box">

        <h2 style={{ color: "white", marginBottom: "20px" }}>
          Prescription List
        </h2>

        {prescriptions.length === 0 ? (
          <p
            style={{
              color: "white",
              fontSize: "22px",
              textAlign: "center",
              fontWeight: "bold"
            }}
          >
            No Prescriptions Found 
          </p>
        ) : (
          prescriptions.map((p) => (
            <div
              key={p.id}
              style={{
                background: "rgba(255,255,255,0.2)",
                padding: "20px",
                marginBottom: "20px",
                borderRadius: "15px",
                color: "white",
                backdropFilter: "blur(10px)"
              }}
            >
              <p><b>Doctor:</b> {p.doctor_name}</p>
              <p><b>Date:</b> {p.appointment_date}</p>
              <p><b>Medicines:</b> {p.medicines}</p>
              <p><b>Notes:</b> {p.notes}</p>
            </div>
          ))
        )}

      </div>
    </div>
  </div>
);
}
export default MyPrescriptions;