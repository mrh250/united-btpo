"use client";

import { Gymnast } from "../types/gymnast";
import { Mail, Phone, Users, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function GymnastModal({
  gymnast,
  onClose,
}: {
  gymnast: Gymnast;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {gymnast && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-xl shadow-lg max-w-lg w-full p-6 relative"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {gymnast.firstName} {gymnast.lastName}
            </h2>

            <p className="mb-2">
              <strong>Birthday:</strong> {gymnast.birthday}
            </p>
            <p className="mb-4">
              <strong>Level:</strong> {gymnast.level}
            </p>

            {/* Guardians */}
            <div className="space-y-4">
              {gymnast.guardians.map((g, idx) => (
                <div key={idx} className="border-l-2 pl-3 border-primary/40">
                  <p className="flex items-center gap-2 font-medium text-gray-800">
                    <Users size={16} /> {g.name}
                  </p>
                  {g.cell && (
                    <p className="flex items-center gap-2">
                      <Phone size={16} className="text-primary" /> {g.cell}
                    </p>
                  )}
                  {g.email && (
                    <p className="flex items-center gap-2">
                      <Mail size={16} className="text-primary" /> {g.email}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
