'use client';
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
const BrowseRooms = () => {
  const [rooms, setRoomsData] = useState([]);
  const fetchRoomData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/localstay');
      console.log(res.status);
      console.log(res.data);
      setRoomsData(res.data);
    }
    catch (err) {
      console.error("Error fetching rooms:", err);
    }
  };
  useEffect(() => {
    fetchRoomData();
  }, []);

  return (
    <div className="bg-gray-50 py-10 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Available Rooms</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <div key={room.id} className="bg-white rounded shadow p-4">
              <img src={room.image} alt={room.title} className="rounded mb-4" />
              <h2 className="text-xl font-semibold">{room.title}</h2>
              <p className="text-gray-600">{room.location}</p>
              <p className="text-blue-600 font-bold mt-2">₹{room.price} / night</p>
              <Link href={`/localstay/${room._id}`} className="inline-block mt-4 text-blue-500 hover:underline">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrowseRooms;