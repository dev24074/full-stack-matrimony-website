import Link from 'next/link';

const events = [
  { id: 'photography', title: 'Wedding Photography', summary: 'Capture your best moments.' },
  { id: 'decor', title: 'Event Decoration', summary: 'Make your wedding memorable.' }
];

export default function InfodazzPage() {
  return (
    <main className="min-h-screen p-8 bg-orange-50">
      <h1 className="text-3xl font-bold text-orange-600 mb-6 text-center">Infodazz: Wedding Services</h1>
      <div className="grid gap-6 max-w-4xl mx-auto">
        {events.map(event => (
          <div key={event.id} className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-orange-500">{event.title}</h2>
            <p className="text-gray-600 mb-2">{event.summary}</p>
            <Link href={`/infodazz/${event.id}`} className="text-sm text-orange-600 underline font-medium">Know More</Link>
          </div>
        ))}
      </div>
    </main>
  );
}
