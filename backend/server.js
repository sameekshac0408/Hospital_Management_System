const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* DATABASE CONNECTION */

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root", // change if needed
  database: "hospital_db"
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected ");
  }
});

/* LOGIN */
app.post("/login", (req, res) => {

  const { email, password, role } = req.body;

  const sql = `
    SELECT * FROM users
    WHERE email = ? AND password = ? AND role = ?
  `;

  db.query(sql, [email, password, role], (err, result) => {

    if (err) {
      console.log(err);
      return res.json({ success: false });
    }

    if (result.length > 0) {

      res.json({
        success: true,
        id: result[0].id,
        full_name: result[0].full_name,
        role: result[0].role
      });

    } else {

      res.json({
        success: false
      });

    }

  });

});

/* REGISTER PATIENT */

app.post("/register", (req, res) => {

  const {
    full_name,
    email,
    password,
    phone
  } = req.body;

  const sql =
    "INSERT INTO users(full_name,email,password,role,phone) VALUES(?,?,?,?,?)";

  db.query(
    sql,
    [full_name, email, password, "patient", phone],
    (err, result) => {

      if (err) {
        console.log(err);
       app.post("/book-appointment", (req, res) => {

  const {
    patient_id,
    doctor_id,
    appointment_date,
    time_slot,
  } = req.body;

  console.log(req.body);

  const sql = `
    INSERT INTO appointments
    (patient_id, doctor_id, appointment_date, time_slot)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [patient_id, doctor_id, appointment_date, time_slot],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.json({
          success: false,
          error: err,
        });
      }

      res.json({
        success: true,
      });
    }
  );
});
      }

      else {
        res.json({ success: true });
      }

    }
  );

});

/* ADD DOCTOR */

app.post("/add-doctor", (req, res) => {

  const {
    full_name,
    email,
    password,
    phone,
    specialization,
    qualification,
    experience,
    consultation_fee
  } = req.body;

  const userSql =
    "INSERT INTO users(full_name,email,password,role,phone) VALUES(?,?,?,?,?)";

  db.query(
    userSql,
    [full_name, email, password, "doctor", phone],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.json({ success: false });
      }

      const user_id = result.insertId;

      const doctorSql =
        `
        INSERT INTO doctors
        (user_id,specialization,qualification,experience,consultation_fee)
        VALUES(?,?,?,?,?)
        `;

      db.query(
        doctorSql,
        [
          user_id,
          specialization,
          qualification,
          experience,
          consultation_fee
        ],
        (err2, result2) => {

          if (err2) {
            console.log(err2);
            res.json({ success: false });
          }

          else {
            res.json({ success: true });
          }

        }
      );

    }
  );

});

/* GET DOCTORS */

app.get("/doctors", (req, res) => {

  const sql = `
    SELECT doctors.id, users.full_name
    FROM doctors
    JOIN users
    ON doctors.user_id = users.id
  `;

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      res.json([]);
    }

    else {
      res.json(result);
    }

  });

});

/* BOOK APPOINTMENT */

app.post("/book-appointment", (req, res) => {

  const {
    patient_name,
    doctor_id,
    appointment_date,
    time_slot,
  } = req.body;

  const findPatient = `
SELECT patients.id
FROM patients
JOIN users ON patients.user_id = users.id
WHERE LOWER(users.full_name) = LOWER(?)
`;

  db.query(findPatient, [patient_name], (err, result) => {

    if (err) {
      console.log(err);
      return res.json({ success: false });
    }

    if (result.length === 0) {
      return res.json({
        success: false,
        message: "Patient not found"
      });
    }

    const patient_id = result[0].id;

    const sql = `
      INSERT INTO bookappointments
      (patient_id, doctor_id, appointment_date, time_slot, status)
      VALUES (?, ?, ?, ?, 'booked')
    `;

    db.query(
      sql,
      [patient_id, doctor_id, appointment_date, time_slot],
      (err, data) => {

        if (err) {
          console.log(err);
          return res.json({ success: false });
        }

        return res.json({ success: true });

      }
    );

  });

});
// ADMIN → ALL APPOINTMENTS
app.get("/appointments", (req, res) => {

  const sql = `
    SELECT 
      bookappointments.*,
      puser.full_name AS patient_name,
      duser.full_name AS doctor_name
    FROM bookappointments

    JOIN patients 
      ON bookappointments.patient_id = patients.id

    JOIN users puser
      ON patients.user_id = puser.id

    JOIN doctors
      ON bookappointments.doctor_id = doctors.id

    JOIN users duser
      ON doctors.user_id = duser.id
  `;

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      return res.json([]);
    }

    res.json(result);
  });
});


// DOCTOR APPOINTMENTS
app.get("/doctor-appointments/:id", (req, res) => {

  const doctorUserId = req.params.id;

  const sql = `
    SELECT 
      bookappointments.*,
      puser.full_name AS patient_name,
      duser.full_name AS doctor_name
    FROM bookappointments

    JOIN patients 
      ON bookappointments.patient_id = patients.id

    JOIN users puser
      ON patients.user_id = puser.id

    JOIN doctors
      ON bookappointments.doctor_id = doctors.id

    JOIN users duser
      ON doctors.user_id = duser.id

    WHERE doctors.user_id = ?
  `;

  db.query(sql, [doctorUserId], (err, result) => {

    if (err) {
      console.log(err);
      return res.json([]);
    }

    res.json(result);
  });
});


// PATIENT APPOINTMENTS
app.get("/patient-appointments/:id", (req, res) => {

  const patientUserId = req.params.id;

  const sql = `
    SELECT 
      bookappointments.*,
      puser.full_name AS patient_name,
      duser.full_name AS doctor_name
    FROM bookappointments

    JOIN patients 
      ON bookappointments.patient_id = patients.id

    JOIN users puser
      ON patients.user_id = puser.id

    JOIN doctors
      ON bookappointments.doctor_id = doctors.id

    JOIN users duser
      ON doctors.user_id = duser.id

    WHERE patients.user_id = ?
  `;

  db.query(sql, [patientUserId], (err, result) => {

    if (err) {
      console.log(err);
      return res.json([]);
    }

    res.json(result);
  });
});
/* VIEW APPOINTMENTS */

app.get("/appointments/:patientId", (req, res) => {
  const patientId = req.params.patientId;

  const sql = `
    SELECT appointments.*, 
           patients.full_name AS patient_name,
           doctors.full_name AS doctor_name
    FROM appointments
    JOIN patients ON appointments.patient_id = patients.id
    JOIN doctors ON appointments.doctor_id = doctors.id
    WHERE appointments.patient_id = ?
  `;

  db.query(sql, [patientId], (err, result) => {
    if (err) {
      console.log(err);
      res.send([]);
    } else {
      res.send(result);
    }
  });
});

app.get("/appointments", (req, res) => {

  const sql = `
    SELECT 
      bookappointments.id,
      p.full_name AS patient_name,
      d.full_name AS doctor_name,
      bookappointments.appointment_date,
      bookappointments.time_slot,
      bookappointments.status

    FROM bookappointments

    JOIN patients pa
      ON bookappointments.patient_id = pa.id

    JOIN users p
      ON pa.user_id = p.id

    JOIN doctors doc
      ON bookappointments.doctor_id = doc.id

    JOIN users d
      ON doc.user_id = d.id
  `;

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      return res.json([]);
    }

    res.json(result);

  });

});
app.get("/patients", (req, res) => {

  db.query(
    "SELECT * FROM patients",
    (err, result) => {

      if (err) {
        console.log(err);
        res.json([]);
      } else {
        res.json(result);
      }

    }
  );

});

app.get("/appointments/patient/:id", (req, res) => {

  const sql = `
    SELECT
      bookappointments.*,
      patients.full_name AS patient_name,
      doctors.full_name AS doctor_name
    FROM bookappointments
    JOIN patients
      ON bookappointments.patient_id = patients.id
    JOIN doctors
      ON bookappointments.doctor_id = doctors.id
    WHERE patient_id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {

    if (err) {
      console.log(err);
      res.json([]);
    } else {
      res.json(result);
    }

  });

});

app.put("/cancel/:id", (req, res) => {

  const sql = `
    UPDATE bookappointments
    SET status = 'cancelled'
    WHERE id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {

    if (err) {
      console.log(err);
      return res.json({ success: false });
    }

    return res.json({ success: true });

  });

});
app.get("/appointments/doctor/:id", (req, res) => {

  const sql = `
    SELECT
      bookappointments.*,
      patients.full_name AS patient_name,
      doctors.full_name AS doctor_name
    FROM bookappointments
    JOIN patients
      ON bookappointments.patient_id = patients.id
    JOIN doctors
      ON bookappointments.doctor_id = doctors.id
    WHERE doctor_id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {

    if (err) {
      console.log(err);
      res.json([]);
    } else {
      res.json(result);
    }

  });

});

/* CANCEL APPOINTMENT */

app.put("/cancel-appointment/:id", (req, res) => {

  const sql =
    "UPDATE bookappointments SET status='cancelled' WHERE id=?";

  db.query(sql, [req.params.id], (err, result) => {

    if (err) {
      console.log(err);
      res.json({ success: false });
    }

    else {
      res.json({ success: true });
    }

  });

});

/* RESCHEDULE */

app.put("/reschedule-appointment/:id", (req, res) => {

  const sql =
    "UPDATE bookappointments SET appointment_date='2026-05-20' WHERE id=?";

  db.query(sql, [req.params.id], (err, result) => {

    if (err) {
      console.log(err);
      res.json({ success: false });
    }

    else {
      res.json({ success: true });
    }

  });

});

/* ADD PRESCRIPTION */

app.post("/add-prescription", (req, res) => {

  const {
    appointment_id,
    doctor_id,
    medicines,
    notes
  } = req.body;

  const sql = `
    INSERT INTO prescriptions
    (appointment_id, doctor_id, medicines, notes)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      appointment_id,
      doctor_id,
      medicines,
      notes
    ],
    (err, result) => {

      if (err) {
        console.log(err);
        res.json({
          success: false,
          message: "Error"
        });
      }

      else {
        res.json({
          success: true,
          message: "Prescription Added ✅"
        });
      }

    }
  );

});

/* VIEW PRESCRIPTIONS */

app.get("/my-prescriptions/:id", (req, res) => {
  const patient_id = req.params.id;

  const sql = `
    SELECT 
      prescriptions.id,
      prescriptions.medicines,
      prescriptions.notes,
      users.full_name AS doctor_name,
      bookappointments.appointment_date
    FROM prescriptions
    JOIN bookappointments 
      ON prescriptions.appointment_id = bookappointments.id
    JOIN doctors 
      ON prescriptions.doctor_id = doctors.id
    JOIN users 
      ON doctors.user_id = users.id
    WHERE bookappointments.patient_id = ?
  `;

  db.query(sql, [patient_id], (err, result) => {
    if (err) {
      console.log(err);
      res.json({ success: false });
    } else {
      res.json(result);
    }
  });
});
const handleLogin = async () => {

  const res = await fetch("http://localhost:5000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password,
      role
    })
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
const handleBookAppointment = async () => {

  if (!doctorId || !date || !time) {
    alert("Please fill all fields ");
    return;
  }

  try {

    const response = await axios.post(
      "http://localhost:5000/book-appointment",
      {
        patient_id: Number(localStorage.getItem("user_id")),
        doctor_id: doctorId,
        appointment_date: date,
        time_slot: time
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
/* START SERVER */

app.listen(5000, () => {
  console.log("Server Running on Port 5000 ");
});