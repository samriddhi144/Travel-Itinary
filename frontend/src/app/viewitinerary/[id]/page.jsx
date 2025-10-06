'use client';
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';

const ItineraryDetails = () => {
  const { id } = useParams(); // This is _id from MongoDB
  const router = useRouter();
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchItinerary = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/itinerary/getbyid/${id}`);
        setItinerary(res.data);
      } catch (err) {
        console.error('Failed to fetch itinerary:', err.response || err);
        toast.error('Itinerary not found!');
      } finally {
        setLoading(false);
      }
    };

    fetchItinerary();
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <p className="text-gray-600 text-lg animate-pulse">Loading itinerary...</p>
      </div>
    );

  if (!itinerary)
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <p className="text-red-500 text-lg">Itinerary not found.</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 py-12 px-6 flex justify-center items-center">
      <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-full max-w-3xl border border-blue-100">
        <h1 className="text-4xl font-extrabold text-blue-700 text-center mb-6 drop-shadow-sm">
          {itinerary.title}
        </h1>

        <div className="flex justify-between mb-8 text-gray-700">
          <p className="font-medium">
            🗓️ <span className="text-gray-900 font-semibold">Start:</span>{' '}
            {new Date(itinerary.startDate).toLocaleDateString()}
          </p>
          <p className="font-medium">
            ⏰ <span className="text-gray-900 font-semibold">End:</span>{' '}
            {new Date(itinerary.endDate).toLocaleDateString()}
          </p>
        </div>

        <h2 className="text-2xl font-semibold text-indigo-700 mb-5 border-b-2 border-indigo-200 pb-2">
          Destinations
        </h2>

        <div className="space-y-5">
          {itinerary.destinations?.map((dest, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-blue-100 via-indigo-50 to-purple-100 border border-indigo-200 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-2">
                <p className="text-lg font-semibold text-gray-800">📍 {dest.location}</p>
                <p className="text-sm text-gray-500">Day {dest.day}</p>
              </div>
              <p className="text-gray-700 mb-2">
                <span className="font-medium">🎯 Activities:</span> {dest.activities}
              </p>
              <p className="text-gray-600 italic">
                <span className="font-medium">📝 Note:</span> {dest.note}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <button
            onClick={() => router.push('/manage-itinerary')}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
          >
            ← Back to Manage Itineraries
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItineraryDetails;










