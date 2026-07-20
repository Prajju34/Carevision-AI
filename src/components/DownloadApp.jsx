function DownloadApp() {
  const downloadAndroid = () => {
    window.open("https://play.google.com/store", "_blank");
  };

  const downloadIOS = () => {
    window.open("https://www.apple.com/app-store/", "_blank");
  };

  return (
    <section
      style={{
        padding: "80px 20px",
        textAlign: "center",
        background: "#111827",
        color: "white",
      }}
    >
      <h2 style={{ fontSize: "40px" }}>📱 Download PulseGuard AI</h2>

      <p
        style={{
          color: "#cbd5e1",
          marginTop: "20px",
          fontSize: "18px",
        }}
      >
        Download our mobile app for Android and iPhone.
      </p>

      <div
        style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={downloadAndroid}
          style={{
            padding: "15px 30px",
            background: "#06b6d4",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          📱 Google Play
        </button>

        <button
          onClick={downloadIOS}
          style={{
            padding: "15px 30px",
            background: "#06b6d4",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          🍎 App Store
        </button>
      </div>
    </section>
  );
}

export default DownloadApp;