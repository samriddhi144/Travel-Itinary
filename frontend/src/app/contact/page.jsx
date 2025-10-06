'use client';
import React from 'react';

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex justify-center items-center py-12 px-4 relative overflow-hidden">

      {/* Floating circles */}
      <div className="absolute -top-20 -left-20 w-32 h-32 bg-pink-200 rounded-full opacity-30 animate-pulse-slow"></div>
      <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-purple-200 rounded-full opacity-30 animate-pulse-slow"></div>

      <section className="w-full max-w-3xl bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-pink-100 animate-fade-in-up">
        <div className="text-center mb-8 animate-fade-in-up animate-delay-200">
          <h1 className="text-3xl font-extrabold text-pink-600 mb-2">Contact Us ✉️</h1>
          <p className="text-gray-600">
            We’d love to hear from you! Fill out the form below and we’ll get back to you soon.
          </p>
        </div>

        <form className="flex flex-wrap -m-2">
          {/* Name */}
          <div className="p-2 w-1/2 animate-fade-in-up animate-delay-400">
            <label htmlFor="name" className="block text-sm mb-2 text-gray-700">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full p-3 rounded-xl border border-pink-200 shadow-sm bg-white focus:ring-2 focus:ring-pink-300 focus:outline-none"
            />
          </div>

          {/* Email */}
          <div className="p-2 w-1/2 animate-fade-in-up animate-delay-600">
            <label htmlFor="email" className="block text-sm mb-2 text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full p-3 rounded-xl border border-pink-200 shadow-sm bg-white focus:ring-2 focus:ring-pink-300 focus:outline-none"
            />
          </div>

          {/* Message */}
          <div className="p-2 w-full animate-fade-in-up animate-delay-800">
            <label htmlFor="message" className="block text-sm mb-2 text-gray-700">Message</label>
            <textarea
              id="message"
              name="message"
              className="w-full p-3 h-32 rounded-xl border border-pink-200 shadow-sm bg-white focus:ring-2 focus:ring-pink-300 focus:outline-none resize-none"
            ></textarea>
          </div>

          {/* Send Button */}
          <div className="p-2 w-full animate-fade-in-up animate-delay-1000">
            <button
              type="submit"
              className="w-full py-3 px-8 bg-pink-500 text-white rounded-2xl font-semibold shadow-md hover:bg-pink-600 hover:shadow-lg transition-all duration-300"
            >
              SEND
            </button>
          </div>

          {/* Contact Info */}
          <div className="p-2 w-full pt-8 mt-8 border-t border-pink-200 text-center animate-fade-in-up animate-delay-1200">
            <a href="mailto:example@email.com" className="text-pink-600 font-medium">example@email.com</a>
            <p className="leading-normal my-4 text-gray-600">
              49 Smith St.<br />
              Saint Cloud, MN 56301
            </p>
            <div className="inline-flex space-x-4 text-gray-500">
              {/* Social Icons */}
              <a href="#" className="hover:text-pink-600 transition-colors">
                <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="hover:text-pink-600 transition-colors">
                <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                </svg>
              </a>
              <a href="#" className="hover:text-pink-600 transition-colors">
                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
                </svg>
              </a>
              <a href="#" className="hover:text-pink-600 transition-colors">
                <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                </svg>
              </a>
            </div>
          </div>
        </form>
      </section>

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
        .animate-delay-1000 { animation-delay: 1s; }
        .animate-delay-1200 { animation-delay: 1.2s; }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-pulse-slow { animation: pulse-slow 4s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default ContactUs;


