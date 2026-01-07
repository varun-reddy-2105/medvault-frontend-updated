export default function AppHeader({ title }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        marginBottom: 32,
      }}
    >
      <div
        style={{
          width: 42,
          height: 42,
          borderRadius: 12,
          background: "linear-gradient(135deg,#2f80ed,#56ccf2)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 18,
        }}
      >
        MV
      </div>

      <div>
        <h1 style={{ margin: 0 }}>{title}</h1>
        <p style={{ margin: 0 }}>
          MedVault Healthcare Platform
        </p>
      </div>
    </div>
  );
}
