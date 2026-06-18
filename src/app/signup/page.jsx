"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#8B4513";
const BG_LIGHT = "#FFF8F0";

export default function SignupPage() {
  const { signup, loading } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    fullName: "",
    email: "",
    password: "",
    description: "",
    experience: "",
    age: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    await signup({
      ...formData,
      age: formData.age ? Number(formData.age) : null
    });
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: BG_LIGHT }}>
      {/* Left Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 lg:p-16">
        <div className="w-full max-w-lg">
          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-3xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>Create Account</h1>
            <p className="text-gray-600 text-sm">Join us to experience the finest vanilla and saffron.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">Username</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow text-sm disabled:opacity-50"
                  style={{ focusRing: PRIMARY_COLOR }}
                  placeholder="johndoe12"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow text-sm disabled:opacity-50"
                  style={{ focusRing: PRIMARY_COLOR }}
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow text-sm disabled:opacity-50"
                  style={{ focusRing: PRIMARY_COLOR }}
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow text-sm disabled:opacity-50"
                  style={{ focusRing: PRIMARY_COLOR }}
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow text-sm disabled:opacity-50"
                  style={{ focusRing: PRIMARY_COLOR }}
                  placeholder="25"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">Experience</label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow text-sm disabled:opacity-50"
                  style={{ focusRing: PRIMARY_COLOR }}
                  placeholder="e.g. 5 years in Saffron trade"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                disabled={loading}
                rows="2"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow text-sm disabled:opacity-50 resize-none"
                style={{ focusRing: PRIMARY_COLOR }}
                placeholder="Tell us about yourself..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 text-white font-bold text-lg rounded-xl transition-transform hover:scale-[1.02] shadow-md mt-4 disabled:opacity-50 flex items-center justify-center gap-2"
              style={{ backgroundColor: PRIMARY_COLOR }}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Creating Account...
                </>
              ) : (
                "Sign Up"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600 text-sm">
            Already have an account?{" "}
            <Link href="/login" className="font-bold hover:underline" style={{ color: PRIMARY_COLOR }}>
              Log In
            </Link>
          </p>
        </div>
      </div>

      {/* Right Image Section */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <Image
          src="https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/LYLJZ4MNJPT4F7TURYL73JGG.jpeg?width=1280&dpr=1.5"
          alt="Premium Saffron"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
          <h2 className="text-white text-5xl font-serif text-center px-12 leading-tight">
            "Our Reputation is Quality."
          </h2>
        </div>
      </div>
    </div>
  );
}
