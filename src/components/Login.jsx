import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

function Login() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(
        auth,
        loginData.email,
        loginData.password
      );

      alert("Login Successful!");

      setLoginData({
        email: "",
        password: "",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section
      style={{
        background: "#111827",
        color: "white",
        padding: "90px 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "20px",
        }}
      >
        🔐 Login
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "450px",
          margin: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={loginData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={loginData.password}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            padding: "15px",
            background: "#06b6d4",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </form>
    </section>
  );
}

const inputStyle = {
  padding: "15px",
  borderRadius: "10px",
  border: "none",
  fontSize: "16px",
};

export default Login;