import { motion } from "framer-motion";

export default function MetricCard({ icon, label, value }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260 }}
      className="card"
    >
      <div style={{ marginBottom: "14px" }}>{icon}</div>
      <p>{label}</p>
      <h1>{value}</h1>
    </motion.div>
  );
}
