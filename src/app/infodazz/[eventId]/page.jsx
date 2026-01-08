import { notFound } from 'next/navigation';

const eventDetails = {
  photography: {
    title: 'Wedding Photography',
    description: 'Professional photography to capture every magical moment of your special day.'
  },
  decor: {
    title: 'Event Decoration',
    description: 'Transform your wedding venue with creative and stunning decorations.'
  }
};

export default function EventDetail({ params }) {
  const event = eventDetails[params.eventId];
  if (!event) return notFound();

  return (
    <main className="min-h-screen p-8 bg-orange-50 text-center">
      <h1 className="text-4xl font-bold text-orange-600 mb-4">{event.title}</h1>
      <p className="text-gray-700 max-w-2xl mx-auto">{event.description}</p>
    </main>
  );
}
