// src/app/events/[eventId]/page.jsx
export default function EventDetails({ params }) {
  const { eventId } = params;
  const content = {
    photography: "We offer premium wedding photography services.",
    banquet: "Find the most beautiful and affordable banquet halls."
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold capitalize">{eventId.replace('-', ' ')}</h1>
      <p className="mt-4 text-gray-700">{content[eventId] || 'More details coming soon!'}</p>
    </div>
  );
}
