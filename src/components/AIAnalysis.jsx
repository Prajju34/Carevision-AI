function AIAnalysis() {
  const report = [
    {
      title: "Disease Risk",
      value: "Low",
      color: "#22c55e",
    },
    {
      title: "Heart Condition",
      value: "Normal",
      color: "#22c55e",
    },
    {
      title: "Blood Pressure",
      value: "Stable",
      color: "#3b82f6",
    },
    {
      title: "AI Recommendation",
      value: "Healthy Lifestyle",
      color: "#f59e0b",
    },
  ];

  return (
    <section
      style={{
        background: "#111827",
        color: "white",
        padding: "90px 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "20px",
        }}
      >
        🤖 AI Health Analysis
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          marginBottom: "45px",
        }}
      >
        Artificial Intelligence generated health report.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {report.map((item, index) => (
          <div
            key={index}
            style={{
              width: "240px",
              background: "#1f2937",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <h3>{item.title}</h3>

            <h2
              style={{
                marginTop: "20px",
                color: item.color,
              }}
            >
              {item.value}
            </h2>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AIAnalysis;