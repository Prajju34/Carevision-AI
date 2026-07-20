function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      review:
        "PulseGuard AI helped me monitor my health daily. The dashboard is simple and very useful.",
    },
    {
      name: "Priya Patel",
      review:
        "The AI symptom checker gave quick guidance and encouraged me to visit a doctor in time.",
    },
    {
      name: "Dr. Anil Kumar",
      review:
        "A promising healthcare platform with a clean interface and useful monitoring features.",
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
      <h2 style={{ fontSize: "42px", marginBottom: "50px" }}>
        ⭐ Testimonials
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {reviews.map((item, index) => (
          <div
            key={index}
            style={{
              width: "320px",
              background: "#111827",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <h3>{item.name}</h3>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "20px",
                lineHeight: "1.7",
              }}
            >
              "{item.review}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;