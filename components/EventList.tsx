type Event = {
    date: string;
    title: string;
  };
  
  export default function EventList({ events }: { events: Event[] }) {
    return (
      <ul className="space-y-2">
        {events.map((event, i) => (
          <li key={i} className="p-3 border rounded-lg shadow-sm bg-white">
            <span className="font-semibold">{event.date}:</span> {event.title}
          </li>
        ))}
      </ul>
    );
  }
  