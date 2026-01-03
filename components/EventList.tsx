"use client";

import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

interface Event {
  id: number;
  title: string;
  date: string; // ISO string 'YYYY-MM-DD'
  location?: string;
}

interface EventListProps {
  events: Event[];
}

export default function EventList({ events }: EventListProps) {
  const [view, setView] = useState<"list" | "calendar">("list");

  const monthsToShow = 6;
  const today = new Date();

  // Array of month-start dates for the next 6 months
  const months = Array.from({ length: monthsToShow }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth() + i, 1);
    return d;
  });

  // Highlight days with events
  const tileContent = ({ date, view }: { date: Date; view: string }) => {
    if (view === "month") {
      const dayEvents = events.filter(
        (e) => new Date(e.date).toDateString() === date.toDateString()
      );
      if (dayEvents.length > 0) {
        return (
          <div className="relative group w-full h-full flex items-center justify-center">
            <div className="w-3 h-3 bg-[#ecd100] rounded-full"></div>

            {/* Tooltip */}
            <div className="absolute bottom-full mb-1 hidden group-hover:flex flex-col bg-black text-white text-sm p-2 rounded shadow-lg z-50 w-40">
              {dayEvents.map((e) => (
                <div key={e.id}>
                  <p className="font-bold">{e.title}</p>
                  {e.location && <p>{e.location}</p>}
                  <p>{new Date(e.date).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </div>
        );
      }
    }
    return null;
  };

  return (
    <div>
      {/* Toggle buttons */}
      <div className="flex justify-center mb-6 space-x-4">
        <button
          className={`px-4 py-2 rounded-lg font-medium ${
            view === "list" ? "bg-[#ecd100] text-black" : "bg-white text-black"
          }`}
          onClick={() => setView("list")}
        >
          List View
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium ${
            view === "calendar" ? "bg-[#ecd100] text-black" : "bg-white text-black"
          }`}
          onClick={() => setView("calendar")}
        >
          Calendar View
        </button>
      </div>

      {/* List view */}
      {view === "list" && (
        <ul className="space-y-4">
          {events.map((event) => (
            <li
              key={event.id}
              className="p-4 bg-[#ecd100] rounded shadow hover:scale-105 transition transform"
            >
              <h3 className="font-bold text-black">{event.title}</h3>
              <p className="text-black">{new Date(event.date).toLocaleDateString()}</p>
              {event.location && <p className="text-black">{event.location}</p>}
            </li>
          ))}
        </ul>
      )}

      {/* Calendar view */}
      {view === "calendar" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {months.map((monthStart) => (
            <Calendar
              key={monthStart.toISOString()}
              value={monthStart}
              view="month"
              selectRange={false}
              showNeighboringMonth={false}
              tileContent={tileContent}
              className="bg-black rounded-lg p-2 text-white shadow-lg"
            />
          ))}
        </div>
      )}
    </div>
  );
}
