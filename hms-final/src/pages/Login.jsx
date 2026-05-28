import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password, role })
    });

    const data = await res.json();

  if (data.success) {

  localStorage.setItem("user_id", data.id);

  localStorage.setItem("role", data.role);

  localStorage.setItem("patient_name", data.full_name);

  if (data.role === "admin") {
    navigate("/admin");

  } else if (data.role === "doctor") {
    navigate("/doctor");

  } else {
    navigate("/patient");
  }

} else {
  alert("Invalid credentials ");
}
  };
  return (
    <div className="front-bg">
      <div className="back-link" onClick={() => navigate(-1)}>
        ← Back
      </div>

      <div className="container">
        <h2>Login</h2>

        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        <select onChange={(e) => setRole(e.target.value)}>
          <option>Select Role</option>
          <option value="admin">Admin</option>
          <option value="doctor">Doctor</option>
          <option value="patient">Patient</option>
        </select>

        <button className="primary" onClick={handleLogin}>
          Login
        </button>

        

        <button
          className="secondary"
          onClick={() => navigate("/register")}
        >
          Register
        </button>
      </div>
    </div>
  );
}

export default Login;