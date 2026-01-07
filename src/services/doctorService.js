/* ======================================================
   DOCTOR SERVICE (SAFE DUMMY MODE)
   — No redirects
   — No 401
   — UI will NEVER be empty
====================================================== */

/* ============================
   PATIENT → DOCTOR DISCOVERY
============================ */

export const getDoctors = async () => {
  return [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiologist",
      experience: 12,
      fee: 500,
      rating: 4.6,
    },
    {
      id: 2,
      name: "Dr. Anita Sharma",
      specialization: "Dermatologist",
      experience: 9,
      fee: 400,
      rating: 4.4,
    },
    {
      id: 3,
      name: "Dr. Arjun Mehta",
      specialization: "Orthopedic",
      experience: 15,
      fee: 600,
      rating: 4.8,
    },
  ];
};

export const getDoctorById = async (id) => {
  const doctors = await getDoctors();
  return doctors.find((d) => d.id === Number(id));
};

/* ============================
   DOCTOR DASHBOARD
============================ */

export const getDoctorDashboard = async () => {
  return {
    todayAppointments: 6,
    waitingPatients: 2,
    activePatients: 38,
    consultationsDone: 124,
  };
};

/* ============================
   DOCTOR APPOINTMENTS
============================ */

export const getDoctorAppointments = async () => {
  return [
    {
      id: 1,
      patientName: "Anita Sharma",
      date: "29 Dec 2025",
      time: "10:00 AM",
      mode: "ONLINE",
      status: "PENDING",
    },
    {
      id: 2,
      patientName: "Rahul Verma",
      date: "29 Dec 2025",
      time: "11:30 AM",
      mode: "CLINIC",
      status: "CONFIRMED",
    },
  ];
};

export const approveAppointment = async (id) => {
  return { success: true };
};

export const rejectAppointment = async (id) => {
  return { success: true };
};

/* ============================
   DOCTOR → PATIENTS
============================ */

/* ======================================================
   DOCTOR → ASSIGNED PATIENTS (SAFE VERSION)
====================================================== */

export const getAssignedPatients = async () => {
  // 🔥 DO NOT CALL BACKEND NOW
  // const res = await api.get("/doctor/patients");
  // return res.data;

  return [
    {
      id: 1,
      name: "Anita Sharma",
      age: 42,
      condition: "Hypertension",
      lastVisit: "2024-12-22",
      status: "Under Treatment",
    },
    {
      id: 2,
      name: "Rahul Verma",
      age: 36,
      condition: "Diabetes",
      lastVisit: "2024-12-21",
      status: "Follow-up Due",
    },
    {
      id: 3,
      name: "Meera Iyer",
      age: 29,
      condition: "Migraine",
      lastVisit: "2024-12-20",
      status: "Stable",
    },
  ];
};


/* ============================
   PRESCRIPTIONS
============================ */

export const uploadPrescription = async (data) => {
  return { success: true };
};
