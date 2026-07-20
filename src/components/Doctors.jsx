function Doctors() {
  const bookAppointment = (doctor) => {
    alert(
      `Appointment request sent successfully!

Doctor: ${doctor}

Our team will contact you soon.`
    );
  };

  const doctors = [
    {
      name: "Dr. Rajesh Kumar",
      specialty: "Cardiologist",
      icon: "👨‍⚕️",
    },
    {
      name: "Dr. Priya Sharma",
      specialty: "Neurologist",
      icon: "👩‍⚕️",
    },
    {
      name: "Dr. Ahmed Khan",
      specialty: "General Physician",
      icon: "🩺",
    },
    {
      name: "Dr. Sneha Patil",
      specialty: "Pediatrician",
      icon: "👩‍⚕️",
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
        👨‍⚕️ Our Specialists
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "25px",
        }}
      >
        {doctors.map((doctor, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "25px",
              borderRadius: "15px",
              width: "250px",
            }}
          >
            <div style={{ fontSize: "60px" }}>{doctor.icon}</div>

            <h3>{doctor.name}</h3>

            <p style={{ color: "#06b6d4" }}>{doctor.specialty}</p>

            <button
              onClick={() => bookAppointment(doctor.name)}
              style={{
                marginTop: "15px",
                padding: "12px 20px",
                background: "#06b6d4",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Doctors;