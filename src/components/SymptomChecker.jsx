import { useState } from "react";
import ai from "../gemini";

function SymptomChecker() {
  const [symptom, setSymptom] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!symptom.trim()) {
      setResult("Please enter your symptoms.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
You are an experienced medical AI assistant.

A user says:
"${symptom}"

Give:
1. Possible causes
2. Home remedies
3. When to see a doctor
4. Emergency warning signs

End with:
"This information is not a medical diagnosis. Please consult a qualified doctor."
`,
      });

      setResult(response.text);
    } catch (error) {
      console.error(error);
      setResult(
        "❌ Unable to connect to Gemini AI. Please check your API key or internet connection."
      );
    }

    setLoading(false);
  };

  return (
    <section
      id="symptom-checker"
      style={{
        padding: "80px 20px",
        textAlign: "center",
        color: "white",
      }}
    >
      <h2>🤖 AI Symptom Checker</h2>

      <textarea
        rows="5"
        placeholder="Describe your symptoms..."
        value={symptom}
        onChange={(e) => setSymptom(e.target.value)}
        style={{
          width: "80%",
          maxWidth: "700px",
          padding: "15px",
          borderRadius: "10px",
          fontSize: "18px",
        }}
      />

      <br />

      <button
        onClick={askAI}
        disabled={loading}
        style={{
          marginTop: "20px",
          padding: "15px 30px",
          background: "#ff3b30",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        {loading ? "Thinking..." : "Ask Gemini AI"}
      </button>

      {result && (
        <div
          style={{
            marginTop: "30px",
            maxWidth: "900px",
            margin: "30px auto",
            background: "#111827",
            border: "2px solid red",
            borderRadius: "15px",
            padding: "20px",
            textAlign: "left",
            whiteSpace: "pre-wrap",
          }}
        >
          <h3>🤖 AI Response</h3>
          <p>{result}</p>
        </div>
      )}
    </section>
  );
}

export default SymptomChecker;