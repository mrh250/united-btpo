"use client";

import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function GymnastModal({
  gymnast,
  onClose,
}: {
  gymnast: any;
  onClose: () => void;
}) {
  if (!gymnast) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          layoutId={`${gymnast.firstName}-${gymnast.lastName}`} // shared layout
          className="relative rounded-2xl shadow-2xl max-w-3xl w-full p-8 overflow-y-auto"
          style={{ backgroundColor: "#ecd100" }}
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.8 }}
          transition={{ duration: 0.3 }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-900 hover:text-gray-700 font-bold"
          >
            <X size={28} />
          </button>

          {/* Header */}
          <div className="border-b pb-4 mb-6">
            <h2 className="text-3xl font-bold text-gray-900">
              {gymnast.firstName} {gymnast.lastName}
            </h2>
            <p className="text-gray-800 text-lg mt-1">Level {gymnast.level}</p>
            <p className="text-gray-800">Birthday: {gymnast.birthday}</p>
          </div>

          {/* Guardians */}
          <div className="space-y-4">
            {gymnast.guardians.map((guardian: any, index: number) => (
              <motion.div
                key={index}
                className="border rounded-lg p-4"
                style={{ backgroundColor: "#fff9d6" }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <h3 className="font-semibold text-lg text-gray-900">{guardian.name}</h3>
                <p className="text-gray-800">📞 {guardian.cell}</p>
                {guardian.email && (
                  <p className="text-gray-800">
                    ✉️{" "}
                    <a
                      href={`mailto:${guardian.email}`}
                      className="text-blue-800 font-medium hover:underline"
                    >
                      {guardian.email}
                    </a>
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
