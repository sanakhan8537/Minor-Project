'use client';
import React from 'react';
import { useParams } from 'next/navigation';

const RoomDetail = () => {
  const { id } = useParams();

  // Placeholder data – ideally you'd fetch this based on ID
  const room = {
    title: "Cozy Room in Delhi",
    location: "Delhi, India",
    price: 1500,
    description:
      "Spacious and comfortable room perfect for solo travelers or couples. Close to metro and local markets.",
    image: "https://via.placeholder.com/600x400",
  };

  return (
    <div className="bg-gray-50 py-10 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <img src={room.image} alt={room.title} className="w-full rounded mb-6" />
        <h1 className="text-3xl font-bold mb-2">{room.title}</h1>
        <p className="text-gray-600 mb-1">Location: {room.location}</p>
        <p className="text-blue-600 font-semibold text-lg mb-4">₹{room.price} / night</p>
        <h2 className="text-xl font-semibold mb-2">Description</h2>
        <p className="text-gray-700 mb-6">{room.description}</p>
        <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Book Now</button>
      </div>
    </div>
  );
};

export default RoomDetail;