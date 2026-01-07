export default function Profile() {
  return (
    <div className="card" style={{ maxWidth: 600 }}>
      <h2>My Profile</h2>
      <p style={{ marginBottom: 20 }}>
        Manage your personal and medical details
      </p>

      <div className="profile-grid">
        <Field label="Full Name" value="Varun Reddy" />
        <Field label="Email" value="varun@email.com" />
        <Field label="Phone Number" value="+91 98765 43210" />
        <Field label="Age" value="23" />
        <Field label="Gender" value="Male" />
        <Field label="Blood Group" value="O+" />
        <Field label="Chronic Conditions" value="None" />
        <Field label="Allergies" value="No known allergies" />
      </div>

      <button
        className="consult-btn"
        style={{ marginTop: 24 }}
      >
        Edit Profile
      </button>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <p style={{ fontSize: 13, color: "#6b7280" }}>{label}</p>
      <strong>{value}</strong>
    </div>
  );
}
