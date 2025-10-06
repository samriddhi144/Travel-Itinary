'use client';
import React from 'react';
import Link from 'next/link';
import { IconMap2, IconCalendarEvent, IconUser } from '@tabler/icons-react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex flex-col relative overflow-hidden">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-32 px-6 relative">
        <div className="max-w-3xl animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-extrabold text-pink-600 mb-6 drop-shadow-lg">
            Welcome to Travel Buddy! ✈️
          </h1>
          <p className="text-gray-700 text-lg md:text-xl mb-10 leading-relaxed animate-fade-in-up animate-delay-200">
            Plan your perfect trips, track your destinations, and explore new adventures — all in one cozy, intuitive interface!
          </p>
          <Link 
            href="/create-itinerary" 
            className="inline-block bg-pink-500 text-white px-10 py-4 rounded-3xl font-semibold shadow-xl hover:bg-pink-600 hover:shadow-2xl transition-transform duration-300 transform hover:-translate-y-2 hover:scale-105"
          >
            Create Itinerary
          </Link>
        </div>

        {/* Decorative Floating Circles */}
        <div className="absolute -top-16 -left-16 w-32 h-32 bg-pink-200 rounded-full opacity-30 animate-pulse-slow"></div>
        <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-purple-200 rounded-full opacity-30 animate-pulse-slow"></div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-pink-100 hover:scale-105 transform transition-all duration-500 hover:shadow-3xl animate-fade-in-up animate-delay-200">
            <IconMap2 className="w-14 h-14 mx-auto text-pink-500 mb-5" />
            <h3 className="text-2xl font-bold text-pink-600 mb-3">Explore Destinations</h3>
            <p className="text-gray-600 leading-relaxed">
              Discover amazing places and plan your trip effortlessly with our intuitive interface.
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-purple-100 hover:scale-105 transform transition-all duration-500 hover:shadow-3xl animate-fade-in-up animate-delay-400">
            <IconCalendarEvent className="w-14 h-14 mx-auto text-purple-500 mb-5" />
            <h3 className="text-2xl font-bold text-purple-600 mb-3">Plan Your Schedule</h3>
            <p className="text-gray-600 leading-relaxed">
              Organize your travel days, activities, and notes with a cute pastel calendar layout.
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-blue-100 hover:scale-105 transform transition-all duration-500 hover:shadow-3xl animate-fade-in-up animate-delay-600">
            <IconUser className="w-14 h-14 mx-auto text-blue-500 mb-5" />
            <h3 className="text-2xl font-bold text-blue-600 mb-3">Manage Profiles</h3>
            <p className="text-gray-600 leading-relaxed">
              Keep track of your itineraries and preferences in one cozy, easy-to-use dashboard.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-6 mb-32 relative">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-pink-100 p-12 text-center max-w-2xl mx-auto hover:shadow-3xl transition-all duration-500 animate-fade-in-up animate-delay-800">
          <h2 className="text-3xl md:text-4xl font-bold text-pink-500 mb-5 drop-shadow-sm">
            Ready to start your adventure? 🌸
          </h2>
          <p className="text-gray-700 mb-8 text-lg leading-relaxed">
            Join now and create your first itinerary with just a few clicks!
          </p>
          <Link 
            href="/signup" 
            className="inline-block bg-pink-500 text-white px-10 py-4 rounded-3xl font-semibold shadow-xl hover:bg-pink-600 hover:shadow-2xl transition-transform duration-300 transform hover:-translate-y-2 hover:scale-105"
          >
            Sign Up Now
          </Link>
        </div>

        {/* Floating Stars */}
        <div className="absolute top-10 left-1/4 w-6 h-6 bg-yellow-300 rounded-full opacity-70 animate-bounce-slow"></div>
        <div className="absolute bottom-10 right-1/3 w-8 h-8 bg-yellow-200 rounded-full opacity-70 animate-bounce-slow"></div>
        <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-pink-300 rounded-full opacity-60 animate-bounce-slower"></div>
      </section>

      {/* Custom Animations in Tailwind */}
      <style jsx>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
        .animate-delay-200 { animation-delay: 0.2s; }
        .animate-delay-400 { animation-delay: 0.4s; }
        .animate-delay-600 { animation-delay: 0.6s; }
        .animate-delay-800 { animation-delay: 0.8s; }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-pulse-slow { animation: pulse-slow 4s infinite ease-in-out; }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow { animation: bounce-slow 3s infinite ease-in-out; }

        @keyframes bounce-slower {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slower { animation: bounce-slower 4s infinite ease-in-out; }
      `}</style>

    </div>
  );
};

export default HomePage;






