function Footer() {
  return (
    <footer
      style={{
        background: "#0f172a",
        color: "white",
        padding: "40px 20px",
        textAlign: "center",
        borderTop: "1px solid #1e293b",
      }}
    >
      <h2 style={{ color: "#22d3ee" }}>❤️ PulseGuard AI</h2>

      <p
        style={{
          marginTop: "15px",
          color: "#cbd5e1",
          lineHeight: "1.8",
        }}
      >
        AI Powered Healthcare Monitoring System
      </p>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <span>🏥 Healthcare</span>
        <span>🤖 Artificial Intelligence</span>
        <span>🔒 Secure Data</span>
        <span>🚑 Emergency Support</span>
      </div>

      <hr
        style={{
          margin: "30px auto",
          border: "1px solid #1e293b",
          width: "80%",
        }}
      />

      <p style={{ color: "#94a3b8" }}>
        © 2026 PulseGuard AI | Built with React + Vite + Firebase
      </p>
    </footer>
  );
}

export default Footer;