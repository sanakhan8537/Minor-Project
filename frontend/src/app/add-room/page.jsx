'use client';
import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
const AddRoom = () => {
  const initialValues = {
    title: '',
    location: '',
    price: '',
    description: '',
    image: null,
  };
  const validationSchema = Yup.object({
    title: Yup.string().required('Required'),
    location: Yup.string().required('Required'),
    price: Yup.number().required('Required').positive('Must be positive'),
    description: Yup.string().required('Required'),
    // image validation can be added optionally
  });
  const handleSubmit = (values) => {
    console.log('Form values:', values);
    alert('Room added (mock)');
  };

  return (
    <div className="bg-gray-100 py-10 min-h-screen">
      <div className="max-w-2xl mx-auto bg-white p-8 shadow rounded">
        <h1 className="text-2xl font-bold mb-6">Add a New Room</h1>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Room Title</label>
            <input type="text" className="w-full border px-4 py-2 rounded mt-1" placeholder="Cozy room in Delhi" />
          </div>

          <div>
            <label className="block text-sm font-medium">Location</label>
            <input type="text" className="w-full border px-4 py-2 rounded mt-1" placeholder="Delhi, India" />
          </div>

          <div>
            <label className="block text-sm font-medium">Price per Night (INR)</label>
            <input type="number" className="w-full border px-4 py-2 rounded mt-1" placeholder="1500" />
          </div>

          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea className="w-full border px-4 py-2 rounded mt-1" rows="4" placeholder="Room details..."></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium">Upload Image</label>
            <input type="file" className="mt-2" />
          </div>

          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Add Room
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRoom;