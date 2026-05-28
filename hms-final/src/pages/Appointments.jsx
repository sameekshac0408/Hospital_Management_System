import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Appointments() {

  const [appointments, setAppointments] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    fetchAppointments();

  }, []);

  const fetchAppointments = async () => {

    try {

      const role = localStorage.getItem("role");
      const userId = localStorage.getItem("user_id");

      let res;

      // ADMIN
      if (role === "admin") {

        res = await axios.get(
          "http://localhost:5000/appointments"
        );

      }

      // DOCTOR
      else if (role === "doctor") {

        res = await axios.get(
          `http://localhost:5000/doctor-appointments/${userId}`
        );

      }

      // PATIENT
      else {

        res = await axios.get(
          `http://localhost:5000/patient-appointments/${userId}`
        );

      }

      console.log(res.data);

      setAppointments([...res.data]);

    } catch (err) {

      console.log(err);

    }

  };
  const handleCancel = async (id) => {
  try {

    await axios.put(`http://localhost:5000/cancel/${id}`);

    fetchAppointments();

    alert("Appointment Cancelled ");

  } catch (err) {
    console.log(err);
  }
};
  return (

    <div className="dashboard-bg">

      {/* NAVBAR */}
      <div className="navbar">
        <img src="/logo.png" alt="logo" />
        Appointments Dashboard 🧾
      </div>

      {/* BACK */}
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

      <div className="dashboard-container">

        <div
  className="dashboard-box"
  style={{
    width: "900px",
    overflowX: "auto"
  }}
>

          <h2>Appointments</h2>

          <table>

            <thead>

              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {appointments.length > 0 ? (

                appointments.map((appt) => (

                  <tr key={appt.id}>

                    <td>{appt.patient_name}</td>

                    <td>{appt.doctor_name}</td>

                    <td>
                      {new Date(
                        appt.appointment_date
                      ).toLocaleDateString("en-GB")}
                    </td>

                    <td>{appt.time_slot}</td>

                    <td>{appt.status}</td>
                      <td>{appt.status}</td>

<td>
  {appt.status === "booked" && (
    <button
      onClick={() => handleCancel(appt.id)}
      style={{
        background: "red",
        color: "white",
        border: "none",
        padding: "8px 14px",
        borderRadius: "8px",
        cursor: "pointer"
      }}
    >
      Cancel
    </button>
  )}
</td>
                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="5">

                    <h2
                      style={{
                        color: "white",
                        textAlign: "center"
                      }}
                    >
                      No Appointments Found
                    </h2>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Appointments;