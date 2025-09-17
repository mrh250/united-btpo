import EventList from "../components/EventList";
import { events } from "../data/events";

export default function HomePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Welcome to United BTPO</h1>
      <p className="mb-6">Building strong athletes, strong minds, and strong teams.</p>
      <h2 className="text-2xl font-semibold mb-2">Upcoming Events</h2>
      <EventList events={events.slice(0, 5)} />
    </div>
  );
}
