'use client';
import React, { useEffect, useState } from 'react';
import { IconTrash, IconPencil, IconMap2 } from '@tabler/icons-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const ManageItinerary = () => {
  const [itineraries, setItineraries] = useState([]);
  const router = useRouter();

  // Fetch itineraries from backend
  const fetchItineraries = async () => {
    try {
      const res = await axios.get('http://localhost:5000/itinerary/getall');
      setItineraries(res.data);
    } catch (err) {
      console.error('Failed to fetch itineraries:', err.response || err);
      toast.error('Failed to fetch itineraries. Check console.');
    }
  };

  useEffect(() => {
    fetchItineraries();
  }, []);

  // Delete itinerary
  const deleteItinerary = async (id) => {
    if (!confirm('Are you sure you want to delete this itinerary?')) return;
    try {
      await axios.delete(`http://localhost:5000/itinerary/delete/${id}`);
      toast.success('Itinerary deleted!');
      fetchItineraries(); // refresh list
    } catch (err) {
      console.error('Failed to delete itinerary:', err.response || err);
      toast.error('Failed to delete itinerary.');
    }
  };

  // Navigate to edit page
  const editItinerary = (id) => {
    router.push(`/update-itinerary/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-12">
      <div className="container mx-auto px-6">
        <h2 className="text-center font-extrabold text-4xl text-gray-800 mb-12 tracking-wide">
          ✈️ Manage Your Itineraries
        </h2>

        {itineraries.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No itineraries found. Create one first!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {itineraries.map((itinerary) => (
              <div
                key={itinerary._id}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-100"
              >
                <Link
                  href={`/viewitinerary/${itinerary._id}`}
                  className="block no-underline text-current"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="bg-purple-100 p-3 rounded-full">
                      <IconMap2 size={42} className="text-purple-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-2xl text-gray-800">
                        {itinerary.title}
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">
                        {new Date(itinerary.startDate).toLocaleDateString()} →{' '}
                        {new Date(itinerary.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {itinerary.destinations?.length > 0 && (
                    <div className="text-sm text-gray-700 bg-gray-50 p-4 rounded-xl">
                      <p className="font-semibold mb-2 text-gray-800">📍 Destinations:</p>
                      <ul className="list-disc ml-5 space-y-1 text-gray-600">
                        {itinerary.destinations.map((dest, i) => (
                          <li key={i}>
                            <span className="font-medium text-gray-800">{dest.location}</span> — {dest.day}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Link>

                <div className="flex justify-between items-center mt-6 border-t pt-4">
                  <div className="flex gap-3">
                    <button
                      onClick={() => editItinerary(itinerary._id)}
                      className="bg-blue-100 text-blue-600 rounded-lg p-2 hover:bg-blue-200 transition"
                    >
                      <IconPencil size={22} />
                    </button>

                    <button
                      onClick={() => deleteItinerary(itinerary._id)}
                      className="bg-red-100 text-red-600 rounded-lg p-2 hover:bg-red-200 transition"
                    >
                      <IconTrash size={22} />
                    </button>
                  </div>

                  <Link
                    href={`/viewitinerary/${itinerary._id}`}
                    className="text-indigo-600 text-sm font-semibold hover:underline hover:text-indigo-800 transition"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageItinerary;














