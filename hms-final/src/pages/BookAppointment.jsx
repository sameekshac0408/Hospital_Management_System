import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BookAppointment() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // PATIENT ID
  const [patientName, setPatientName] = useState("");

  // FETCH DOCTORS
  useEffect(() => {

    axios
      .get("http://localhost:5000/doctors")
      .then((res) => {
        setDoctors(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  //  BOOK APPOINTMENT
  const handleBookAppointment = async () => {

    if (!patientName || !doctorId || !date || !time) {
      alert("Please fill all fields ");
      return;
    }

    try {

      console.log({
       patient_name: patientName,
        doctor_id: doctorId,
        appointment_date: date,
        time_slot: time,
      });

      const response = await axios.post(
        "http://localhost:5000/book-appointment",
        {
          patient_name: patientName,
          doctor_id: doctorId,
          appointment_date: date,
          time_slot: time,
        }
      );

      if (response.data.success) {

        alert("Appointment Booked Successfully ");

        navigate("/appointments");

      } else {

        alert("Booking Failed ");

      }

    } catch (error) {

      console.log(error);

      alert("Server Error ");

    }
  };

  return (
    <div className="dashboard-bg">

      {/* NAVBAR */}
      <div className="navbar">
        <img src="/logo.png" alt="logo" />
        Book Appointment 📋
      </div>

      {/* BACK BUTTON */}
      <div
        className="back-link"
        onClick={() => {

          const role = localStorage.getItem("role");

          if (role === "admin") {
            navigate("/admin");
          }

          else if (role === "doctor") {
            navigate("/doctor");
          }

          else {
            navigate("/patient");
          }

        }}
      >
        ← Back
      </div>

      {/* CENTER CONTAINER */}
      <div className="dashboard-container">

        {/* BOX */}
        <div
  className="dashboard-box"
  style={{
    width: "500px",
    padding: "35px",
    borderRadius: "20px",
    backdropFilter: "blur(10px)",
    background: "rgba(255,255,255,0.2)",
    boxShadow: "0px 8px 32px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxHeight: "550px",
    overflowY: "auto"
  }}
>

          {/* HEADING */}
          <h2
            style={{
              color: "white",
              textAlign: "center",
              fontSize: "32px",
              marginBottom: "10px"
            }}
          >
            
          </h2>

          {/*  PATIENT ID */}
          <input
  type="text"
  placeholder="Enter Patient Name"
  value={patientName}
  onChange={(e) => setPatientName(e.target.value)}
  style={{
    width: "100%",
    height: "40px",
    padding: "18px",
    borderRadius: "10px",
    border: "none",
    fontSize: "14px",
    background: "white"
  }}
/>

          {/* DOCTOR */}
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            style={{
              width: "100%",
              height: "40px",
              padding: "0 14px",
              borderRadius: "8px",
              border: "none",
              fontSize: "14px",
              backgroundColor: "white",
              color: "black",
              outline: "none"
            }}
          >
            <option value="">Select Doctor</option>

            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.full_name}
              </option>
            ))}
          </select>

          {/* DATE */}
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{
              width: "100%",
              height:"40px",
              padding: "8px",
              borderRadius: "10px",
              border: "none",
              fontSize: "18px",
              background: "white"
            }}
          />

          {/* TIME */}
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={{
              width: "100%",
              height: "40px",
              padding: "0 10px",
              borderRadius: "10px",
              border: "none",
              fontSize: "18px",
              backgroundColor: "white",
              color: "black",
              outline: "none"
            }}
          >
            <option value="">Select Time</option>
            <option value="10:00 AM">10:00 AM</option>
            <option value="11:00 AM">11:00 AM</option>
            <option value="12:00 PM">12:00 PM</option>
            <option value="02:00 PM">02:00 PM</option>
            <option value="03:00 PM">03:00 PM</option>
          </select>

          {/* BOOK BUTTON */}
          <button onClick={handleBookAppointment}>
            Book Appointment 📅
          </button>

          {/* LOGOUT BUTTON */}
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
  );
}

export default BookAppointment;