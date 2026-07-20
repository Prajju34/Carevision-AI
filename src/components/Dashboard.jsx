function Dashboard() {
  const stats = [
    {
      title: "👨‍⚕️ Doctors",
      value: "120+",
    },
    {
      title: "🏥 Hospitals",
      value: "35+",
    },
    {
      title: "😊 Happy Patients",
      value: "15,000+",
    },
    {
      title: "🚑 Emergency Support",
      value: "24/7",
    },
  ];

  return (
    <section
      id="dashboard"
      style={{
        padding: "80px 20px",
        background: "#0f172a",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "20px",
        }}
      >
        📊 PulseGuard AI Dashboard
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          marginBottom: "50px",
          fontSize: "18px",
        }}
      >
        Real-time healthcare statistics powered by AI.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {stats.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "30px",
              borderRadius: "15px",
              width: "220px",
              boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            }}
          >
            <h3>{item.title}</h3>

            <h1
              style={{
                color: "#06b6d4",
                marginTop: "20px",
              }}
            >
              {item.value}
            </h1>
          </div>
        ))}
      </div>

      <button
        onClick={() =>
          alert("Welcome to the PulseGuard AI Dashboard! More features are coming soon.")
        }
        style={{
          marginTop: "40px",
          padding: "15px 30px",
          background: "#06b6d4",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "18px",
          fontWeight: "bold",
        }}
      >
        Open Dashboard
      </button>
    </section>
  );
}

export default Dashboard;