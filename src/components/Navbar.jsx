import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 40px",
        background: "rgba(5,10,25,0.85)",
        backdropFilter: "blur(15px)",
        borderBottom: "1px solid #00F5FF",
        boxShadow: "0 0 20px #00F5FF55",
      }}
    >
      <motion.h2
        whileHover={{ scale: 1.05 }}
        style={{
          color: "#00F5FF",
          margin: 0,
          fontWeight: "bold",
          textShadow: "0 0 12px #00F5FF",
        }}
      >
        ⚡ PulseGuard AI
      </motion.h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
        }}
      >
        {[
          ["Home", "#"],
          ["Features", "#features"],
          ["Dashboard", "#dashboard"],
          ["About", "#about"],
          ["Contact", "#contact"],
        ].map(([name, link]) => (
          <motion.a
            key={name}
            href={link}
            whileHover={{
              scale: 1.15,
              color: "#00F5FF",
            }}
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
              transition: "0.3s",
            }}
          >
            {name}
          </motion.a>
        ))}
      </div>

      <motion.button
        whileHover={{
          scale: 1.08,
          boxShadow: "0 0 25px #00F5FF",
        }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          window.location.href = "#login";
        }}
        style={{
          padding: "12px 28px",
          borderRadius: "10px",
          border: "none",
          background:
            "linear-gradient(90deg,#00F5FF,#3B82F6,#8B5CF6)",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Login
      </motion.button>
    </motion.nav>
  );
}

export default Navbar;