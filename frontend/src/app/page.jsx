import React from "react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white">
      {/* Navbar */}
      <header className="flex justify-between items-center p-6 shadow-md bg-white">
        <h1 className="text-2xl font-bold text-blue-600">StayConnect</h1>
        <nav className="space-x-6">
          <Link href="/browse-rooms" className="hover:text-blue-600">Browse Rooms</Link>
          <Link href="/login" className="hover:text-blue-600">Login</Link>
          <Link
            href="/signup"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Sign Up
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex flex-1 flex-col items-center justify-center text-center px-6">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-800 leading-tight">
          Travel Smarter, <span className="text-blue-600">Stay Local</span>
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-xl">
          Find affordable stays with locals, experience authentic food, and connect
          with real culture — all at your fingertips.
        </p>

        <div className="mt-8 space-x-4">
          <Link
            href="/browse-rooms"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Browse Stays
          </Link>
          <Link
            href="/add-rooms"
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-100"
          >
            List Your Home
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-inner p-4 text-center text-gray-500">
        © {new Date().getFullYear()} StayConnect. All rights reserved.
      </footer>
    </div>
  );
}