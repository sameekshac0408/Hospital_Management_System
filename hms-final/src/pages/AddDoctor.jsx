import { useState } from "react";
import { useNavigate } from "react-router-dom"; 

function AddDoctor() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    specialization: "",
    qualification: "",
    experience: "",
    fee: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:5000/add-doctor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div style={{ padding: "30px" }}>
      
      {/* NAVBAR */}
      <div className="navbar">
        <img src="/logo.png" alt="logo" />
        Add Doctor 🩺
      </div>

      <div className="dashboard-bg">

        {/*  BACK BUTTON */}
        <div 
          className="back-link" 
          onClick={() => navigate(-1)}
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            color: "black",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          ← Back
        </div>

        <div className="dashboard-container">
          <div className="dashboard-box">

            <input name="full_name" placeholder="Full Name" onChange={handleChange} /><br /><br />
            <input name="email" placeholder="Email" onChange={handleChange} /><br /><br />
            <input name="phone" placeholder="Phone" onChange={handleChange} /><br /><br />
            <input name="specialization" placeholder="Specialization" onChange={handleChange} /><br /><br />
            <input name="qualification" placeholder="Qualification" onChange={handleChange} /><br /><br />
            <input name="experience" placeholder="Experience" onChange={handleChange} /><br /><br />
            <input name="fee" placeholder="Consultation Fee" onChange={handleChange} /><br /><br />

            <button onClick={handleSubmit}>Add Doctor</button>
            <button onClick={() => navigate("/login")}>
  Logout
</button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AddDoctor;