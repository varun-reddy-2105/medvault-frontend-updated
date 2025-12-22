import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPatientDashboard } from "../../services/patientService";
import MetricCard from "../../components/ui/MetricCard";

const PatientDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPatientDashboard()
      .then(res => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (!data) {
    return <p>Unable to load dashboard</p>;
  }

  const {
    profileSummary,
    upcomingAppointment,
    appointmentStats,
    medicalRecordSummary,
    notificationSummary
  } = data;

  return (
    <div>
      <h2>Welcome, {profileSummary.fullName}</h2>
      <p>Here’s your health overview</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        <MetricCard
          title="Upcoming Appointment"
          value={
            upcomingAppointment
              ? `${upcomingAppointment.doctorName} • ${upcomingAppointment.date}`
              : "None"
          }
          onClick={() => navigate("/patient/appointments")}
        />

        <MetricCard
          title="Appointments"
          value={`${appointmentStats.total} total`}
          subtitle={`${appointmentStats.completed} completed`}
          onClick={() => navigate("/patient/appointments")}
        />

        <MetricCard
          title="Medical Records"
          value={`${medicalRecordSummary.totalRecords} records`}
          onClick={() => navigate("/patient/records")}
        />

        <MetricCard
          title="Notifications"
          value={`${notificationSummary.unreadCount} unread`}
          onClick={() => navigate("/patient/notifications")}
        />
      </div>

      <div style={{ marginTop: 30, display: "flex", gap: 15 }}>
        <button onClick={() => navigate("/patient/doctors")}>
          ➕ Book Appointment
        </button>

        <button onClick={() => navigate("/patient/consult")}>
          📹 Consult Online
        </button>

        <button onClick={() => navigate("/patient/records")}>
          📂 Upload Record
        </button>
      </div>
    </div>
  );
};

export default PatientDashboard;
