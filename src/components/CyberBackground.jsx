import { motion } from "framer-motion";

function CyberBackground() {
  return (
    <>
      {/* Background */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -5,
          background:
            "radial-gradient(circle at center, #120000, #050505, #000000)",
        }}
      />

      {/* Moving Red Grid */}
      <motion.div
        animate={{
          backgroundPosition: [
            "0px 0px",
            "150px 150px",
            "0px 0px",
          ],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -4,
          backgroundImage:
            "linear-gradient(rgba(255,0,0,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,0,.15) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Big Hacker Boxes */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: ["-100px", "110vh"],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "linear",
          }}
          style={{
            position: "fixed",
            left: `${Math.random() * 100}%`,
            width: "35px",
            height: "35px",
            border: "2px solid #ff0000",
            boxShadow: "0 0 15px red",
            zIndex: -3,
          }}
        />
      ))}

      {/* Red Glow */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        style={{
          position: "fixed",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "#ff000055",
          filter: "blur(120px)",
          top: "10%",
          left: "10%",
          zIndex: -2,
        }}
      />

      {/* Rotating Ring 1 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: "fixed",
          width: "900px",
          height: "900px",
          border: "1px solid rgba(255,0,0,.2)",
          borderRadius: "50%",
          top: "-250px",
          right: "-250px",
          zIndex: -2,
        }}
      />

      {/* Rotating Ring 2 */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: "fixed",
          width: "650px",
          height: "650px",
          border: "1px solid rgba(255,0,0,.15)",
          borderRadius: "50%",
          bottom: "-150px",
          left: "-150px",
          zIndex: -2,
        }}
      />
    </>
  );
}

export default CyberBackground;