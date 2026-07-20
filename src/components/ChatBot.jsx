import { useState } from "react";
import ai from "../gemini";

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function askAI() {
    if (!message.trim()) return;

    setLoading(true);
    setReply("");

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: `You are PulseGuard AI, a helpful healthcare assistant.
Give educational information only.
Do not claim to diagnose diseases.
If symptoms seem serious, advise the user to seek urgent medical care.

User: ${message}`,
      });

      console.log("Gemini Response:", response);

      setReply(response.text);
    } catch (error) {
      console.error("Gemini Error:", error);
      alert(error.message);

      setReply(
        "❌ Unable to connect to Gemini AI.\n\n" +
        error.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "65px",
          height: "65px",
          borderRadius: "50%",
          border: "none",
          background: "#ff0000",
          color: "white",
          fontSize: "28px",
          cursor: "pointer",
          boxShadow: "0 0 20px red",
          zIndex: 9999,
        }}
      >
        🤖
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "95px",
            right: "20px",
            width: "360px",
            background: "#111827",
            border: "2px solid red",
            borderRadius: "15px",
            padding: "20px",
            color: "white",
            boxShadow: "0 0 20px red",
            zIndex: 9999,
          }}
        >
          <h2>PulseGuard AI Assistant</h2>

          <textarea
            rows="4"
            placeholder="Describe your symptoms..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              marginTop: "10px",
            }}
          />

          <button
            onClick={askAI}
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "10px",
              padding: "12px",
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>

          {reply && (
            <div
              style={{
                marginTop: "15px",
                background: "#1f2937",
                padding: "12px",
                borderRadius: "10px",
                whiteSpace: "pre-wrap",
              }}
            >
              {reply}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default ChatBot;