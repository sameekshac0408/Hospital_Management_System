import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);

    if (data.success) {
      navigate("/"); // go to login
    }
  };

  return (
    <div className="dashboard-bg">

      {/* NAVBAR */}
      <div className="navbar">
        <img src="/logo.png" alt="logo" />
        Patient Register
      </div>

      {/* BACK BUTTON */}
      <div
  className="back-link"
  onClick={() => {
    const role = localStorage.getItem("role");

    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/login");
    }
  }}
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
      <div className="dashboard-container">
        <div className="dashboard-box" style={{ width: "400px" }}>
          <h2>Patient Register</h2>

          <input name="full_name" placeholder="Full Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="password" placeholder="Password" onChange={handleChange} />
          <input name="phone" placeholder="Phone" onChange={handleChange} />
          <input name="age" placeholder="Age" onChange={handleChange} />
          <input name="gender" placeholder="Gender" onChange={handleChange} />
          <input name="blood_group" placeholder="Blood Group" onChange={handleChange} />
          <input name="address" placeholder="Address" onChange={handleChange} />
          <input name="emergency_contact" placeholder="Emergency Contact" onChange={handleChange} />
          <input name="medical_history" placeholder="Medical History" onChange={handleChange} />

          <button onClick={handleRegister}>Register</button>
        </div>
      </div>
    </div>
  );
}

export default Register;