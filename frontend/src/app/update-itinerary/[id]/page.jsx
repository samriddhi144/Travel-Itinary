'use client';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import axios from 'axios';

const UpdateItinerary = () => {
  const { id } = useParams(); // MongoDB _id
  const router = useRouter();
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItinerary = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/itinerary/getbyid/${id}`);
        const updatedDest = (res.data.destinations || []).map(dest => ({
          location: dest.location || '',
          day: dest.day || '',
          activities: dest.activities || '',
          note: dest.note || '',
          _uid: Date.now() + Math.random(),
        }));

        setFormData({
          title: res.data.title || '',
          startDate: res.data.startDate || '',
          endDate: res.data.endDate || '',
          destinations: updatedDest,
        });
      } catch (err) {
        console.error('Failed to fetch itinerary:', err.response || err);
        toast.error('Itinerary not found!');
      } finally {
        setLoading(false);
      }
    };
    fetchItinerary();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value || '' });
  };

  const handleDestinationChange = (index, e) => {
    const { name, value } = e.target;
    const newDest = [...formData.destinations];
    newDest[index][name] = value || '';
    setFormData({ ...formData, destinations: newDest });
  };

  const addDestination = () => {
    const newDest = { location: '', day: '', activities: '', note: '', _uid: Date.now() + Math.random() };
    setFormData({ ...formData, destinations: [...formData.destinations, newDest] });
  };

  const removeDestination = (index) => {
    const newDest = formData.destinations.filter((_, i) => i !== index);
    setFormData({ ...formData, destinations: newDest });
    toast.success('Destination removed');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/itinerary/update/${id}`, formData);
      toast.success('Itinerary updated!');
      router.push('/manage-itinerary');
    } catch (err) {
      console.error('Failed to update itinerary:', err.response || err);
      toast.error('Failed to update itinerary!');
    }
  };

  if (loading) return <p className="text-center mt-20">Loading...</p>;
  if (!formData) return <p className="text-center mt-20 text-red-500">Itinerary not found</p>;

  return (
    <div className="min-h-screen p-5 sm:p-10 bg-gradient-to-br from-purple-50 via-purple-100 to-purple-200">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-purple-700">Update {formData.title}</h1>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
        {/* Title */}
        <input
          type="text"
          name="title"
          value={formData.title || ''}
          onChange={handleChange}
          className="w-full p-3 sm:p-4 border border-purple-300 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
          placeholder="Trip Title"
        />

        {/* Dates */}
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="date"
            name="startDate"
            value={formData.startDate || ''}
            onChange={handleChange}
            className="flex-1 p-3 sm:p-4 border border-purple-300 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
          />
          <input
            type="date"
            name="endDate"
            value={formData.endDate || ''}
            onChange={handleChange}
            className="flex-1 p-3 sm:p-4 border border-purple-300 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
          />
        </div>

        {/* Destinations */}
        <div className="space-y-4">
          {formData.destinations.map((dest, i) => (
            <div key={dest._uid} className="bg-gradient-to-r from-purple-100 via-purple-50 to-purple-200 p-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 relative">
              <h2 className="text-lg font-semibold mb-3 text-purple-700">Destination {i + 1}</h2>
              <button
                type="button"
                onClick={() => removeDestination(i)}
                className="absolute top-3 right-3 text-red-500 hover:text-red-700 font-bold text-lg transition-colors"
              >
                ✕
              </button>

              <input
                type="text"
                name="location"
                value={dest.location || ''}
                onChange={(e) => handleDestinationChange(i, e)}
                className="w-full p-3 border border-purple-200 rounded-lg mb-2 focus:ring-2 focus:ring-purple-300 focus:outline-none"
                placeholder="Location"
              />

              <input
                type="number"
                name="day"
                value={dest.day || ''}
                onChange={(e) => handleDestinationChange(i, e)}
                className="w-full p-3 border border-purple-200 rounded-lg mb-2 focus:ring-2 focus:ring-purple-300 focus:outline-none"
                placeholder="Day"
              />

              <textarea
                name="activities"
                value={dest.activities || ''}
                onChange={(e) => handleDestinationChange(i, e)}
                className="w-full p-3 border border-purple-200 rounded-lg mb-2 focus:ring-2 focus:ring-purple-300 focus:outline-none resize-none"
                placeholder="Activities"
                rows={2}
              />

              <textarea
                name="note"
                value={dest.note || ''}
                onChange={(e) => handleDestinationChange(i, e)}
                className="w-full p-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-300 focus:outline-none resize-none"
                placeholder="Note"
                rows={2}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addDestination}
          className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-purple-200 text-purple-700 font-semibold rounded-xl hover:bg-purple-300 transition-all duration-300 shadow-md"
        >
          + Add Destination
        </button>

        <div className="flex items-center justify-start gap-4 mt-6">
          <button
            type="submit"
            className="bg-purple-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-purple-700 hover:shadow-lg transition-all duration-300"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateItinerary;












