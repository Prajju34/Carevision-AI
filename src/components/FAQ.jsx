function FAQ() {
  const faqs = [
    {
      question: "What is PulseGuard AI?",
      answer:
        "PulseGuard AI is an AI-powered healthcare monitoring system that helps users monitor health and receive intelligent insights.",
    },
    {
      question: "Is my health data secure?",
      answer:
        "Yes. Health information is stored securely using modern authentication and database technologies.",
    },
    {
      question: "Can AI replace doctors?",
      answer:
        "No. PulseGuard AI provides assistance only. Always consult a qualified healthcare professional for diagnosis and treatment.",
    },
    {
      question: "Is this available 24×7?",
      answer:
        "Yes. The platform is designed to provide continuous monitoring and health support.",
    },
  ];

  return (
    <section
      style={{
        background: "#07111f",
        color: "white",
        padding: "90px 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "42px",
          marginBottom: "50px",
        }}
      >
        ❓ Frequently Asked Questions
      </h2>

      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
        }}
      >
        {faqs.map((faq, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              padding: "25px",
              marginBottom: "20px",
              borderRadius: "12px",
            }}
          >
            <h3 style={{ color: "#22d3ee" }}>
              {faq.question}
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "10px",
                lineHeight: "1.8",
              }}
            >
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;