import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await createUserWithEmailAndPassword(
      auth,
      formData.email,
      formData.password
    );

    alert("Registration Successful!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
    });
  } catch (error) {
    alert(error.message);
  }
};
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
          marginBottom: "20px",
        }}
      >
        📝 Create Account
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
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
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
          Register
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

export default Register;