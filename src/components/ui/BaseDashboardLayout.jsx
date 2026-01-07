export default function BaseDashboardLayout({ sidebar, children }) {
  return (
    <div className="app-shell">
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <aside
          style={{
            width: 260,
            background: "#ffffff",
            borderRight: "1px solid #e5e7eb",
            padding: 24,
          }}
        >
          {sidebar}
        </aside>

        <main
          style={{
            flex: 1,
            padding: 32,
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
