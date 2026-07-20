function Hero() {
  const startHealthCheck = () => {
    window.location.href = "#symptom-checker";
  };

  return (
    <section
      style={{
        textAlign: "center",
        padding: "100px 20px",
        color: "white",
      }}
    >
      <h1
        style={{
          fontSize: "60px",
          marginBottom: "20px",
        }}
      >
        AI Powered Healthcare Monitoring
      </h1>

      <p
        style={{
          maxWidth: "800px",
          margin: "auto",
          color: "#cbd5e1",
          fontSize: "20px",
          lineHeight: "1.7",
        }}
      >
        PulseGuard AI uses Artificial Intelligence to monitor health,
        detect diseases early, analyze patient data, and provide
        emergency alerts in real time.
      </p>

      <button
        onClick={startHealthCheck}
        style={{
          marginTop: "40px",
          padding: "15px 35px",
          background: "#06b6d4",
          color: "#ffffff",
          border: "none",
          borderRadius: "10px",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Start Health Check
      </button>
    </section>
  );
}

export default Hero;