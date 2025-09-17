"use client";

import { useState } from "react";
import gymnasts from "../../data/gymnasts";
import GymnastCard from "../../components/GymnastCard";
import GymnastModal from "../../components/GymnastModal";
import { Gymnast } from "../../types/gymnast";
import { AnimatePresence } from "framer-motion";

export default function Directory() {
  const [selectedGymnast, setSelectedGymnast] = useState<Gymnast | null>(null);

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Team Directory</h1>

      {/* Grid of cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {gymnasts.map((gymnast, i) => (
          <GymnastCard
            key={i}
            gymnast={gymnast}
            onClick={() => setSelectedGymnast(gymnast)}
          />
        ))}
      </div>

      {/* Animate modal */}
      <AnimatePresence>
        {selectedGymnast && (
          <GymnastModal
            gymnast={selectedGymnast}
            onClose={() => setSelectedGymnast(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
