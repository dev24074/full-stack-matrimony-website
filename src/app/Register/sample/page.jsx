'use client';

import { useState } from 'react';
import { PhoneCall, MessageCircle } from 'lucide-react';

export default function ProfileCard() {
  const [shortlisted, setShortlisted] = useState(false);

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-4 border border-gray-200 flex gap-4 dark:bg-gray-800 dark:border-gray-700">
         <div className="relative w-32 h-32">
        <img className="w-full h-full rounded-lg object-cover" src="/profile-image.jpg" alt="Aditi" />
        <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold text-white px-2 py-1 rounded">NEWLY JOINED</span>
        <button 
          onClick={() => setShortlisted(!shortlisted)}
          className="absolute top-2 right-2 bg-white text-xs font-medium px-2 py-1 rounded shadow">
          {shortlisted ? 'Shortlisted' : 'Shortlist'}
        </button>
      </div>

      <div className="flex-1">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Aditi</h2>
        <p className="text-sm text-gray-500">M11413548 | Last seen few hours ago</p>
        <ul className="mt-2 text-sm text-gray-700 dark:text-gray-300 space-y-1">
          <li>🔵 29 Yrs, 5'5"</li>
          <li>📘 Devandra Kula Vellalar (Caste No Bar)</li>
          <li>📖 B.Arch, Manager</li>
          <li>📍 Aravankad, Tamil Nadu</li>
        </ul>
        <div className="mt-4 flex items-center space-x-2">
          <button className="px-4 py-2 bg-gray-300 text-gray-800 text-sm rounded-lg">❌ Don't Show</button>
          <button className="px-4 py-2 bg-gray-300 text-gray-800 text-sm rounded-lg">⏭ Skip</button>
          <button className="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg">✔ Send Interest</button>
        </div>
      </div>

      <div className="flex flex-col items-center space-y-2">
        <PhoneCall className="w-6 h-6 text-orange-500 cursor-pointer" />
        <MessageCircle className="w-6 h-6 text-green-500 cursor-pointer" />
      </div>
    </div>
  );
}
