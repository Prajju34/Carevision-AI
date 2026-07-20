function Features() {
  const features = [
    {
      icon: "🩺",
      title: "AI Diagnosis",
      desc: "Predict diseases using Artificial Intelligence."
    },
    {
      icon: "❤️",
      title: "Vital Monitoring",
      desc: "Monitor heart rate, SpO₂ and blood pressure."
    },
    {
      icon: "🚑",
      title: "Emergency Alert",
      desc: "Instant alerts to doctors and family members."
    }
  ];

  return (
    <section
      style={{
        padding: "80px 20px",
        background: "#0f172a",
        color: "white",
        textAlign: "center"
      }}
    >
      <h2 style={{ fontSize: "40px", marginBottom: "50px" }}>
        Our Features
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap"
        }}
      >
        {features.map((item, index) => (
          <div
            key={index}
            style={{
              width: "300px",
              background: "#111827",
              padding: "25px",
              borderRadius: "15px"
            }}
          >
            <h1>{item.icon}</h1>
            <h3>{item.title}</h3>

            <p style={{ color: "#cbd5e1" }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;