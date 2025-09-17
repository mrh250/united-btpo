export default function SchedulePage() {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-4">Practice Schedule</h1>
        <p>Here you’ll find the practice schedule for each level.</p>
        <ul className="list-disc ml-6 mt-4">
          <li>Level 3: Mon/Wed/Fri – 4:00pm–6:00pm</li>
          <li>Level 4: Tue/Thu – 5:00pm–7:30pm</li>
          <li>Optional Levels: Mon–Sat – Times vary</li>
        </ul>
      </div>
    );
  }
  
  export const metadata = {
    title: "United Boys Team Schedule",            // text in the browser tab
    description: "Building strong athletes, strong minds, and strong teams",
    icons: "/favicon.ico",            // path to your favicon
  };
  