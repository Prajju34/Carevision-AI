function Team() {
  const team = [
    {
      name: "AI Assistant",
      role: "Disease Prediction",
      icon: "🤖",
    },
    {
      name: "Doctor Panel",
      role: "Medical Consultation",
      icon: "👨‍⚕️",
    },
    {
      name: "Emergency Team",
      role: "24×7 Response",
      icon: "🚑",
    },
    {
      name: "Health Analytics",
      role: "Patient Monitoring",
      icon: "📊",
    },
  ];

  return (
    <section
      style={{
        background: "#0f172a",
        color: "white",
        padding: "90px 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "50px",
        }}
      >
        👨‍⚕️ Our Team
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {team.map((member, index) => (
          <div
            key={index}
            style={{
              width: "250px",
              background: "#111827",
              padding: "30px",
              borderRadius: "15px",
            }}
          >
            <h1 style={{ fontSize: "60px" }}>{member.icon}</h1>

            <h3 style={{ marginTop: "15px" }}>
              {member.name}
            </h3>

            <p
              style={{
                color: "#22d3ee",
                marginTop: "10px",
              }}
            >
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Team;