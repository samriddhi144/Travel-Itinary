import Link from 'next/link';
import React from 'react';

const Navbar = () => {
  return (
    <header className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex flex-wrap items-center justify-between p-5">
        
        {/* Logo */}
        <a className="flex title-font font-bold items-center text-pink-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            className="w-10 h-10 text-white p-2 bg-pink-500 rounded-full shadow"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="ml-3 text-2xl md:text-3xl">AdventureNest</span>
        </a>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-8 text-base font-medium text-gray-700">
          <Link href="/" className="hover:text-pink-500 transition-colors duration-300">
            Home
          </Link>
          <Link href="/login" className="hover:text-pink-500 transition-colors duration-300">
            Login
          </Link>
          <Link href="/signup" className="hover:text-pink-500 transition-colors duration-300">
            Signup
          </Link>
          <Link href="/contact" className="hover:text-pink-500 transition-colors duration-300">
            Contact
          </Link>
          <Link href="/create-itinerary" className="hover:text-pink-500 transition-colors duration-300">
            Create Itinerary
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;


