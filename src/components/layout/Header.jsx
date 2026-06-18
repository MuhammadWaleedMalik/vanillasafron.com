"use client";

import Link from 'next/link';
import { IoSearchOutline, IoCartOutline } from 'react-icons/io5';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const { getCartCount, isClient } = useCart();
  const { user, loading, logout } = useAuth();
  const cartCount = isClient ? getCartCount() : 0;

  return (
    <header className="bg-white px-8 py-4 flex items-center justify-between shadow-sm sticky top-0 z-50">
      {/* Logo Area */}
      <div className="flex items-center space-x-2 flex-shrink-0">
        <Link href="/" className="flex items-center gap-2 text-xl font-serif text-[#4a3f35]">
          <span className="text-purple-400 text-3xl">🌸</span>
          <span className="font-light tracking-wide flex flex-col">
            <span className="text-base leading-tight">Vanilla Saffron</span>
            <span className="text-xs tracking-widest text-gray-500 uppercase">Imports</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-gray-800">
        <Link href="/shop-all" className="hover:text-gray-500 transition">Shop All</Link>
        <Link href="/about-us" className="hover:text-gray-500 transition">About us</Link>
        <Link href="/stories" className="hover:text-gray-500 transition">Stories</Link>
        <Link href="/faqs" className="hover:text-gray-500 transition">FAQs</Link>
        <Link href="/documents" className="hover:text-gray-500 transition">Documents</Link>
        <Link href="/paella" className="hover:text-gray-500 transition">Paella</Link>
        <Link href="/pricing" className="hover:text-[#8B4513] transition font-bold text-[#8B4513]">Pricing</Link>
        
        {isClient && !loading && user && (
          <>
            {user.role === 'admin' ? (
              <Link href="/admin/dashboard" className="hover:text-red-800 text-red-600 font-bold transition">Admin Dashboard</Link>
            ) : (
              <Link href="/services" className="hover:text-gray-500 transition">Services (Protected)</Link>
            )}
          </>
        )}
      </nav>

      {/* Icons & Auth Controls */}
      <div className="flex items-center space-x-6 text-gray-800">
        <button aria-label="Search" className="hover:text-gray-500 transition text-xl">
          <IoSearchOutline />
        </button>

        {isClient && !loading ? (
          user ? (
            <div className="flex items-center space-x-3 text-sm font-semibold">
              <span className="text-gray-600 hidden sm:inline">
                Hi, <span className="text-[#8B4513] font-bold">{user.fullName.split(' ')[0]}</span>
                {user.role === 'admin' && (
                  <span className="ml-1.5 text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Admin
                  </span>
                )}
              </span>
              <button 
                onClick={logout}
                className="bg-[#8B4513] text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[#6f370f] transition shadow-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-4 text-sm font-semibold">
              <Link href="/login" className="hover:text-gray-500 transition">Login</Link>
              <Link 
                href="/signup" 
                className="bg-[#8B4513] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold hover:bg-[#6f370f] transition shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          )
        ) : (
          <div className="w-16 h-6 bg-gray-100 animate-pulse rounded-md"></div>
        )}

        <Link href="/cart" aria-label="Shopping Cart" className="hover:text-gray-500 transition relative text-xl flex-shrink-0">
          <IoCartOutline />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
