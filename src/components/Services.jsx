function Services() {
  const services = [
    {
      icon: "🩺",
      title: "Health Checkup",
      desc: "AI-powered health assessment and early disease prediction.",
    },
    {
      icon: "💊",
      title: "Medicine Reminder",
      desc: "Never miss your medication with smart reminders.",
    },
    {
      icon: "📅",
      title: "Appointment Booking",
      desc: "Book doctor appointments quickly and easily.",
    },
    {
      icon: "🚑",
      title: "Emergency Support",
      desc: "Instant emergency alerts sent to family and hospitals.",
    },
    {
      icon: "📈",
      title: "Health Reports",
      desc: "View detailed AI-generated health reports anytime.",
    },
    {
      icon: "☁️",
      title: "Cloud Records",
      desc: "Securely store and access your medical records.",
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
        🏥 Our Services
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {services.map((service, index) => (
          <div
            key={index}
            style={{
              width: "280px",
              background: "#111827",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <h1 style={{ fontSize: "55px" }}>{service.icon}</h1>

            <h3 style={{ marginTop: "15px" }}>
              {service.title}
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "15px",
                lineHeight: "1.7",
              }}
            >
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;