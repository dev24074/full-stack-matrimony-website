import React from "react";

const Mailbox = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white p-4 shadow-md">
        <h2 className="text-xl font-semibold mb-4">Received</h2>
        <ul className="space-y-2">
          <li className="text-gray-700">All (4)</li>
          <li className="text-gray-700">Pending (1)</li>
          <li className="text-green-600">Accepted/Replied</li>
          <li className="text-gray-700">Declined (3)</li>
        </ul>
        <h2 className="text-xl font-semibold mt-6 mb-4">Sent</h2>
        <ul className="space-y-2">
          <li className="text-gray-700">All (29)</li>
          <li className="text-gray-700">Pending (26)</li>
          <li className="text-gray-700">Accepted/Replied</li>
          <li className="text-gray-700">Declined (3)</li>
        </ul>
      </aside>

      <main className="flex-1 p-6">
     
      </main>
    </div>
  );
};

export default Mailbox;
