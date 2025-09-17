import EventList from "../../components/EventList";
import { events } from "../../data/events";

export default function EventsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Competition Calendar</h1>
      <EventList events={events} />
    </div>
  );
}
