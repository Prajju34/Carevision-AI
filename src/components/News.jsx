function News() {
  const readMore = (title) => {
    alert(
      `📰 ${title}

This is a demo article for PulseGuard AI.

In the full version, this button will open the complete news article with detailed information.`
    );
  };

  const news = [
    {
      title: "🤖 AI Detects Diseases Earlier",
      description:
        "Artificial Intelligence helps doctors identify diseases faster and improve treatment outcomes.",
    },
    {
      title: "❤️ Heart Monitoring",
      description:
        "Real-time wearable devices continuously monitor heart rate and vital signs.",
    },
    {
      title: "🩺 Telemedicine Growth",
      description:
        "Online doctor consultations make healthcare accessible from anywhere.",
    },
  ];

  return (
    <section
      style={{
        padding: "80px 20px",
        background: "#0f172a",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "40px", marginBottom: "40px" }}>
        📰 Healthcare News
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {news.map((item, index) => (
          <div
            key={index}
            style={{
              width: "320px",
              background: "#1e293b",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <h3>{item.title}</h3>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "15px",
                lineHeight: "1.6",
              }}
            >
              {item.description}
            </p>

            <button
              onClick={() => readMore(item.title)}
              style={{
                marginTop: "20px",
                padding: "12px 25px",
                background: "#06b6d4",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Read More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default News;