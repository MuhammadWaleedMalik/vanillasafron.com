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

export default function LoginPage() {
  const { login, loading } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    await login(formData.email, formData.password);
  };

  return (
    <div className="min-h-screen flex flex-row-reverse" style={{ backgroundColor: BG_LIGHT }}>
      {/* Right Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-4xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>Welcome Back</h1>
            <p className="text-gray-600">Please enter your details to log in.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow disabled:opacity-50"
                style={{ focusRing: PRIMARY_COLOR }}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow disabled:opacity-50"
                style={{ focusRing: PRIMARY_COLOR }}
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded text-[#8B4513] focus:ring-[#8B4513]" />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-sm font-semibold hover:underline" style={{ color: PRIMARY_COLOR }}>
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 text-white font-bold text-lg rounded-xl transition-transform hover:scale-[1.02] shadow-md mt-4 disabled:opacity-50 flex items-center justify-center gap-2"
              style={{ backgroundColor: PRIMARY_COLOR }}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Logging in...
                </>
              ) : (
                "Log In"
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-gray-600">
            Don't have an account?{" "}
            <Link href="/signup" className="font-bold hover:underline" style={{ color: PRIMARY_COLOR }}>
              Sign Up
            </Link>
          </p>
        </div>
      </div>

      {/* Left Image Section */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <Image
          src="https://144654038.cdn6.editmysite.com/uploads/1/4/4/6/144654038/7VKKRIY6PRB2IYI2YF3KPSKL.jpeg?width=1280&dpr=1.5"
          alt="Premium Vanilla Beans"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
          <h2 className="text-white text-5xl font-serif text-center px-12 leading-tight">
            "Sourced directly from the origin."
          </h2>
        </div>
      </div>
    </div>
  );
}
