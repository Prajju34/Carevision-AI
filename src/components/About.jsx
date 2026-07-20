function About() {
  return (
    <section
      style={{
        background: "#07111f",
        color: "white",
        padding: "90px 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "25px",
        }}
      >
        About PulseGuard AI
      </h2>

      <p
        style={{
          maxWidth: "900px",
          margin: "auto",
          color: "#cbd5e1",
          lineHeight: "1.8",
          fontSize: "18px",
        }}
      >
        PulseGuard AI is an intelligent healthcare platform that helps
        patients monitor their health using Artificial Intelligence.
        It provides disease prediction, real-time monitoring,
        emergency alerts, secure medical records, and AI-powered
        recommendations to improve healthcare services.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
          marginTop: "50px",
        }}
      >
        <div
          style={{
            width: "220px",
            padding: "25px",
            background: "#111827",
            borderRadius: "15px",
          }}
        >
          <h1 style={{ color: "#22d3ee" }}>500+</h1>
          <p>Patients Monitored</p>
        </div>

        <div
          style={{
            width: "220px",
            padding: "25px",
            background: "#111827",
            borderRadius: "15px",
          }}
        >
          <h1 style={{ color: "#22d3ee" }}>98%</h1>
          <p>AI Accuracy</p>
        </div>

        <div
          style={{
            width: "220px",
            padding: "25px",
            background: "#111827",
            borderRadius: "15px",
          }}
        >
          <h1 style={{ color: "#22d3ee" }}>24×7</h1>
          <p>Health Monitoring</p>
        </div>
      </div>
    </section>
  );
}

export default About;