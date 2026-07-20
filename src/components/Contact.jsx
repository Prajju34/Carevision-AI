import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendMessage = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill all fields.");
      return;
    }

    alert(
      `Thank you, ${name}!

Your message has been sent successfully.

We will contact you at:
${email}`
    );

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      style={{
        padding: "80px 20px",
        background: "#111827",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "40px" }}>📩 Contact Us</h2>

      <form
        onSubmit={sendMessage}
        style={{
          maxWidth: "500px",
          margin: "40px auto",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "15px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "15px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            padding: "15px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "15px",
            background: "#06b6d4",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;