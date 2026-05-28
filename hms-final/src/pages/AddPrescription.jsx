import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddPrescription() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    medicines: "",
    notes: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
  const doctor_id = localStorage.getItem("user_id");

  console.log("DATA SENT:", {
    appointment_id: id,
    doctor_id,
    medicines: form.medicines,
    notes: form.notes
  });

  if (!form.medicines) {
    alert("Enter medicines ");
    return;
  }

  const res = await fetch("http://localhost:5000/add-prescription", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      appointment_id: id,
      doctor_id,
      medicines: form.medicines,
      notes: form.notes
    })
  });

  const data = await res.json();
  console.log("RESPONSE:", data);   
  alert(data.message);

  if (data.success) {
    navigate("/appointments");
  }
};

 return (
  <div className="dashboard-bg">

    {/* NAVBAR */}
    <div className="navbar">
      <img src="/logo.png" alt="logo" />
      Add Prescription 💊
    </div>

    {/* BACK BUTTON */}
    <div
      className="back-link"
      onClick={() => navigate(-1)}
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

    {/* CENTERED BOX */}
    <div className="dashboard-container">
      <div className="dashboard-box">

        <h2>Add Prescription 💊</h2>

        <textarea
          name="medicines"
          placeholder="Enter medicines"
          onChange={handleChange}
        />

        <textarea
          name="notes"
          placeholder="Additional notes"
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>
          Submit
        </button>
        <button onClick={() => navigate("/login")}>
  Logout
</button>

      </div>
    </div>
  </div>
);
}

export default AddPrescription;