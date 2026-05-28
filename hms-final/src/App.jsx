import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import DoctorDashboard from "./pages/DoctorDashboard.jsx";
import PatientDashboard from "./pages/PatientDashboard.jsx";
import Appointments from "./pages/Appointments.jsx";
import AddDoctor from "./pages/AddDoctor.jsx";
import BookAppointment from "./pages/BookAppointment.jsx";
import AddPrescription from "./pages/AddPrescription.jsx";
import AddPatient from "./pages/AddPatient";
import MyPrescriptions from "./pages/MyPrescriptions";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard/>} />
        <Route path="/doctor" element={<DoctorDashboard/>} />
        <Route path="/patient" element={<PatientDashboard/>} />
        <Route path="/appointments" element={<Appointments/>} />
         <Route path="/add-doctor" element={<AddDoctor/>} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/add-prescription/:id" element={<AddPrescription />} />
        <Route path="/add-patient" element={<AddPatient />} />
        <Route path="/my-prescriptions" element={<MyPrescriptions />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;