'use client';
import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Link from 'next/link';

const CreateItinerary = () => {
  const [formData, setFormData] = useState({
    title: '',
    startDate: '',
    endDate: '',
    destinations: [{ location: '', day: '', activities: '', note: '' }],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDestinationChange = (index, e) => {
    const { name, value } = e.target;
    const newDest = [...formData.destinations];
    newDest[index][name] = value;
    setFormData({ ...formData, destinations: newDest });
  };

  const addDestination = () => {
    setFormData({
      ...formData,
      destinations: [
        ...formData.destinations,
        { location: '', day: '', activities: '', note: '' },
      ],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:5000/itinerary/add',
        formData
      );
      console.log('Backend response:', response.data);
      toast.success('Itinerary saved successfully!');
      window.location.href = '/manage-itinerary';
    } catch (err) {
      console.error('Error saving itinerary:', err.response || err);
      toast.error('Failed to save itinerary. Check console for details.');
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-start p-5 sm:p-10 bg-gradient-to-br from-pink-50 via-pink-100 to-pink-200 relative overflow-hidden">

      {/* Floating pink circles */}
      <div className="absolute -top-16 -left-16 w-24 sm:w-32 h-24 sm:h-32 bg-pink-300 rounded-full opacity-30 animate-pulse-slow"></div>
      <div className="absolute -bottom-16 -right-16 w-36 sm:w-48 h-36 sm:h-48 bg-pink-400 rounded-full opacity-30 animate-pulse-slow"></div>

      <div className="w-full max-w-3xl bg-white/90 backdrop-blur-md p-5 sm:p-10 rounded-3xl shadow-2xl border border-pink-200 animate-fade-in-up">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center mb-6 sm:mb-8 text-pink-600 animate-fade-in-up animate-delay-200">
          Create Your Itinerary
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <input
            type="text"
            name="title"
            placeholder="Trip Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-3 sm:p-4 border border-pink-300 rounded-2xl shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none placeholder-pink-400 animate-fade-in-up animate-delay-400"
          />

          {/* Dates */}
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="flex-1 p-3 sm:p-4 border border-pink-300 rounded-2xl shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none animate-fade-in-up animate-delay-600"
            />
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="flex-1 p-3 sm:p-4 border border-pink-300 rounded-2xl shadow-sm focus:ring-2 focus:ring-pink-400 focus:outline-none animate-fade-in-up animate-delay-600"
            />
          </div>

          {/* Destinations */}
          <h2 className="text-xl sm:text-2xl font-semibold text-pink-600 mb-4 animate-fade-in-up animate-delay-800">
            Destinations
          </h2>
          {formData.destinations.map((dest, i) => (
            <div key={i} className="border border-pink-200 rounded-2xl p-4 sm:p-5 mb-4 shadow-sm bg-pink-50 animate-fade-in-up animate-delay-900">
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={dest.location}
                onChange={(e) => handleDestinationChange(i, e)}
                className="w-full p-2 sm:p-3 border border-pink-300 rounded-xl mb-2 focus:ring-2 focus:ring-pink-400 focus:outline-none"
              />
              <input
                type="number"
                name="day"
                placeholder="Day"
                value={dest.day}
                onChange={(e) => handleDestinationChange(i, e)}
                className="w-full p-2 sm:p-3 border border-pink-300 rounded-xl mb-2 focus:ring-2 focus:ring-pink-400 focus:outline-none"
              />
              <textarea
                name="activities"
                placeholder="Activities"
                value={dest.activities}
                onChange={(e) => handleDestinationChange(i, e)}
                className="w-full p-2 sm:p-3 border border-pink-300 rounded-xl mb-2 focus:ring-2 focus:ring-pink-400 focus:outline-none resize-none"
              />
              <textarea
                name="note"
                placeholder="Note"
                value={dest.note}
                onChange={(e) => handleDestinationChange(i, e)}
                className="w-full p-2 sm:p-3 border border-pink-300 rounded-xl focus:ring-2 focus:ring-pink-400 focus:outline-none resize-none"
              />
            </div>
          ))}

          {/* Buttons on same line */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-1200">
            <button
              type="button"
              onClick={addDestination}
              className="flex-1 py-3 bg-pink-200 text-pink-700 rounded-2xl font-semibold hover:bg-pink-300 transition-all duration-300"
            >
              + Add Destination
            </button>

            <button
              type="submit"
              className="flex-1 py-3 bg-pink-600 text-white rounded-2xl font-semibold hover:bg-pink-700 transition-all duration-300"
            >
              Save Itinerary
            </button>
          </div>

          <Link
            href="/manage-itinerary"
            className="block mt-4 text-center text-pink-600 hover:underline font-semibold animate-fade-in-up animate-delay-1400"
          >
            📂 View Itineraries
          </Link>
        </form>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-delay-200 { animation-delay: 0.2s; }
        .animate-delay-400 { animation-delay: 0.4s; }
        .animate-delay-600 { animation-delay: 0.6s; }
        .animate-delay-800 { animation-delay: 0.8s; }
        .animate-delay-900 { animation-delay: 0.9s; }
        .animate-delay-1200 { animation-delay: 1.2s; }
        .animate-delay-1400 { animation-delay: 1.4s; }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        .animate-pulse-slow { animation: pulse-slow 4s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default CreateItinerary;







