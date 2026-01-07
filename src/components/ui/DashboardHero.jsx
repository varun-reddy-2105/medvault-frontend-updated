import { motion } from "framer-motion";

export default function DashboardHero({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        background:
          "linear-gradient(135deg, #2F80ED 0%, #56CCF2 100%)",
        borderRadius: "28px",
        padding: "40px",
        color: "#ffffff",
        marginBottom: "40px",
      }}
    >
      <h1 style={{ marginBottom: "10px" }}>{title}</h1>
      <p style={{ opacity: 0.9, fontSize: "16px" }}>{subtitle}</p>
    </motion.div>
  );
}
