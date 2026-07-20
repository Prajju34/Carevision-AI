function Stats() {
  const stats = [
    {
      number: "10,000+",
      title: "Patients",
    },
    {
      number: "150+",
      title: "Doctors",
    },
    {
      number: "98%",
      title: "AI Accuracy",
    },
    {
      number: "24×7",
      title: "Emergency Support",
    },
  ];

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
          marginBottom: "50px",
        }}
      >
        📊 PulseGuard AI Statistics
      </h2>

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
              width: "220px",
              background: "#111827",
              padding: "30px",
              borderRadius: "15px",
            }}
          >
            <h1
              style={{
                color: "#22d3ee",
                fontSize: "45px",
              }}
            >
              {item.number}
            </h1>

            <h3 style={{ marginTop: "15px" }}>
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;