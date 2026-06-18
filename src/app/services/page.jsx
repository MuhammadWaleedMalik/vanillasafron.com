"use client";

import { useAuth } from '@/context/AuthContext';

export default function Services() {
  const { logout } = useAuth();

  return (
    <div className="container mx-auto px-8 py-16 text-center">
      <h1 className="text-4xl font-serif text-[#4a3f35] mb-4">Our Services</h1>
      <p className="text-green-600 font-bold mb-4">You have successfully accessed this protected route!</p>
      <p className="text-gray-600">Here are the premium services we offer to our exclusive clients.</p>
      
      <button 
        onClick={logout}
        className="mt-8 bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition font-bold"
      >
        Logout
      </button>
    </div>
  );
}
