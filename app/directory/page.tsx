"use client";

import { useState } from "react";
import { gymnasts } from "@/data/gymnasts";
import GymnastModal from "@/components/GymnastModal";
import GymnastCard from "@/components/GymnastCard";

export default function DirectoryPage() {
  const [selectedGymnast, setSelectedGymnast] = useState<any | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Levels sorted 3 → 10
  const levels = Array.from(new Set(gymnasts.map((g) => g.level))).sort(
    (a, b) => Number(a) - Number(b)
  );

  // Filtered gymnasts by search
  const filteredGymnasts = gymnasts.filter((g) =>
    `${g.firstName} ${g.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-black/80 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-4 text-white">
        Gymnast Directory
      </h1>

      {/* Search bar */}
      <div className="flex justify-center mb-8">
  <input
    type="text"
    placeholder="Search by name..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="
      px-4 py-3
      rounded-full
      w-full max-w-md
      text-white
      placeholder-gray-500
      font-medium
      shadow-lg
      border-2 border-white/30
      focus:outline-none
      focus:ring-4 focus:ring-yellow-300
      focus:border-yellow-500
    "
  />
</div>

      {/* Modal */}
      {selectedGymnast && (
        <GymnastModal
          gymnast={selectedGymnast}
          onClose={() => setSelectedGymnast(null)}
        />
      )}

      {/* Grid of cards grouped by level */}
      <div className="space-y-8">
        {levels.map((level) => {
          const gymnastsInLevel = filteredGymnasts.filter((g) => g.level === level);
          if (gymnastsInLevel.length === 0) return null;

          return (
            <div key={level}>
              <h2 className="text-2xl font-semibold mb-4 text-white">
                Level {level}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {gymnastsInLevel.map((gymnast, idx) => (
                  <GymnastCard
                    key={`${gymnast.firstName}-${gymnast.lastName}-${idx}`}
                    gymnast={gymnast}
                    onClick={() => setSelectedGymnast(gymnast)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
