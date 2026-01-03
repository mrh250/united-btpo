import { Gymnast } from "../types/gymnast";
import { motion } from "framer-motion";

export default function GymnastCard({
  gymnast,
  onClick,
}: {
  gymnast: Gymnast;
  onClick: () => void;
}) {
  return (
    <motion.div
      layoutId={`${gymnast.firstName}-${gymnast.lastName}`} // connects card → modal
      onClick={onClick}
      className="rounded-xl shadow-md cursor-pointer p-4 transition transform hover:scale-105"
      style={{ backgroundColor: "#ecd100" }}
      whileHover={{ scale: 1.05, boxShadow: "0 15px 30px rgba(0,0,0,0.2)" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <h3 className="text-lg font-bold text-gray-900 text-center">
        {gymnast.firstName} {gymnast.lastName}
      </h3>
      <p className="text-gray-800 text-center mt-1">Level {gymnast.level}</p>
    </motion.div>
  );
}
