// src/app/events/page.jsx
const dummyEvents = [
  { id: 'photography', title: 'Wedding Photography', summary: 'Capture your moments forever.' },
  { id: 'banquet', title: 'Banquet Halls', summary: 'Perfect venue for your big day.' }
];

export default function Events() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Infodazz Events</h1>
      <div className="grid gap-4">
        {dummyEvents.map(event => (
          <div key={event.id} className="border p-4 rounded shadow">
            <h2 className="text-xl">{event.title}</h2>
            <p className="text-gray-600">{event.summary}</p>
            <a href={`/events/${event.id}`} className="text-blue-500 underline">Know More</a>
          </div>
        ))}
      </div>
    </div>
  );
}
