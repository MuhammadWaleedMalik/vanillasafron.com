"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcAmex, 
  FaCcDiscover, 
  FaCcApplePay, 
  FaGooglePay,
  FaCcStripe
} from 'react-icons/fa';

export default function Footer() {
  const [contactInfo, setContactInfo] = useState({
    email: 'info@vanillasaffronimports.com',
    phone: '+1 (415) 555-0199',
    address: 'San Francisco, California, USA'
  });

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.settings) {
          setContactInfo({
            email: data.settings.contactEmail || 'info@vanillasaffronimports.com',
            phone: data.settings.contactPhone || '+1 (415) 555-0199',
            address: data.settings.contactAddress || 'San Francisco, California, USA'
          });
        }
      })
      .catch(err => console.error("Error fetching settings:", err));
  }, []);

  return (
    <footer className="bg-[#d2d9c4] pt-12 pb-6 px-8 flex flex-col gap-8 text-[#1a1c18]">
      {/* Top Section: Logo, Contact Info & Links */}
      <div className="flex flex-col md:flex-row md:justify-between gap-6">
        {/* Left Side: Small Logo & Contact details */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 font-serif text-sm">
            <span className="text-purple-500 text-lg">🌸</span>
            <span className="flex flex-col">
              <span className="font-bold">Vanilla Saffron</span>
              <span className="text-[10px] uppercase tracking-wider text-gray-600">Imports</span>
            </span>
          </div>

          <div className="text-xs text-[#4c5243] space-y-1">
            <p className="font-bold text-gray-800 text-[13px] mb-1">Contact Info</p>
            <p><span className="font-semibold">Email:</span> {contactInfo.email}</p>
            <p><span className="font-semibold">Phone:</span> {contactInfo.phone}</p>
            <p><span className="font-semibold">Address:</span> {contactInfo.address}</p>
          </div>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap gap-6 text-[15px] font-bold md:items-start self-start md:self-center">
          <Link href="/shop-all" className="hover:opacity-70 transition">Shop All</Link>
          <Link href="/about-us" className="hover:opacity-70 transition">About us</Link>
          <Link href="/stories" className="hover:opacity-70 transition">Stories</Link>
          <Link href="/faqs" className="hover:opacity-70 transition">FAQs</Link>
          <Link href="/documents" className="hover:opacity-70 transition">Documents</Link>
          <Link href="/paella" className="hover:opacity-70 transition">Paella</Link>
        </nav>
      </div>

      <hr className="border-[#bfc6b1]" />

      {/* Middle Section: Newsletter & Payments */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-2">
        {/* Newsletter */}
        <div className="w-full max-w-md">
          <h3 className="text-xl font-bold mb-4">Stay in the Loop</h3>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Email" 
              className="flex-1 bg-[#c8cfb9] border border-[#a4ab96] text-gray-800 px-4 py-3 outline-none focus:border-[#3f4b33] transition"
              required
            />
            <button 
              type="submit" 
              className="bg-[#3f4b33] text-white px-8 py-3 font-bold hover:bg-[#2c3622] transition"
            >
              Sign up
            </button>
          </form>
        </div>

        {/* Payments */}
        <div className="flex flex-wrap gap-2 text-2xl items-center pb-2">
           <div className="bg-[#00d632] text-white p-[2px] rounded-sm text-sm font-bold px-2 flex items-center h-7">$</div>
           <FaCcApplePay className="text-black text-3xl" />
           <FaGooglePay className="text-black text-3xl" />
           <FaCcVisa className="text-blue-700 text-3xl" />
           <FaCcMastercard className="text-red-500 text-3xl" />
           <FaCcAmex className="text-blue-500 text-3xl" />
           <FaCcDiscover className="text-orange-500 text-3xl" />
           <FaCcStripe className="text-purple-600 text-3xl" />
        </div>
      </div>

      {/* Bottom Section: Legal */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-xs text-[#5c6353] mt-4">
        <p>This form is protected by reCAPTCHA and the Google <a href="#" className="underline">Privacy Policy</a> and <a href="#" className="underline">Terms of Service</a> apply.</p>
        <p className="mt-4 md:mt-0 font-medium text-black">© 2026</p>
      </div>
    </footer>
  );
}
