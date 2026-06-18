"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

const PLANS = [
  {
    id: 'basic',
    name: 'Basic Import Plan',
    price: '$19',
    description: 'Perfect for culinary enthusiasts and small-scale testing.',
    features: [
      'Standard quality Sargol saffron samples (2g/mo)',
      'Planifolia Vanilla beans (5 beans/mo)',
      '10% off bulk store orders',
      'Email support (24h response time)'
    ],
    popular: false,
  },
  {
    id: 'standard',
    name: 'Standard Import Plan',
    price: '$49',
    description: 'Designed for boutique shops and premium restaurants.',
    features: [
      'Premium Sargol Saffron (10g/mo)',
      'Premium Planifolia Vanilla Beans (20 beans/mo)',
      '15% off bulk store orders',
      'Priority shipping on all orders',
      'Priority support (under 4h response)'
    ],
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium Import Plan',
    price: '$99',
    description: 'Tailored for distributors and high-volume operations.',
    features: [
      'Custom source Saffron & Vanilla importing',
      'Unlimited monthly Sargol/Vanilla supply orders',
      '25% off bulk store orders',
      'Personal account manager',
      'Free express temperature-controlled shipping',
      'API access to import schedules'
    ],
    popular: false,
  }
];

export default function PricingPage() {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const router = useRouter();

  const handleSelectPlan = (planId) => {
    if (!user) {
      showNotification('Please log in to purchase a package', 'warning');
      router.push('/login');
      return;
    }

    if (user.role === 'admin') {
      showNotification('Administrators cannot purchase packages', 'error');
      return;
    }

    if (user.packageStatus === 'seized') {
      showNotification('Your subscription has been suspended by admin. Please contact support.', 'error');
      return;
    }

    router.push(`/checkout?plan=${planId}`);
  };

  return (
    <div className="min-h-screen py-20 px-8" style={{ backgroundColor: "#FFF8F0" }}>
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4 text-[#4a3f35]">
            Subscription Pricing Plans
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get direct, fresh imports of grade-A saffron and organic vanilla beans. Select a package to secure your monthly imports.
          </p>
        </div>

        {/* Current Subscription Status Banner */}
        {user && user.role !== 'admin' && user.package !== 'none' && (
          <div className="mb-12 bg-white/70 backdrop-blur border border-[#8B4513]/20 rounded-2xl p-6 text-center max-w-2xl mx-auto shadow-sm">
            <h3 className="text-lg font-bold text-gray-800">
              Your Current Active Plan: <span className="uppercase text-[#8B4513]">{user.package}</span>
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Status: <span className={`font-semibold capitalize ${user.packageStatus === 'active' ? 'text-emerald-600' : 'text-rose-600'}`}>{user.packageStatus}</span>
            </p>
            {user.packageStatus === 'seized' && (
              <p className="text-xs text-rose-600 font-bold mt-2">
                ⚠️ Your subscription has been seized temporarily by administration.
              </p>
            )}
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan) => {
            const isCurrent = user?.package === plan.id;
            return (
              <div 
                key={plan.id}
                className={`relative flex flex-col justify-between bg-white rounded-3xl p-8 shadow-lg border-2 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  plan.popular ? 'border-[#8B4513]' : 'border-transparent'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#8B4513] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                  <p className="text-sm text-gray-500 mb-6">{plan.description}</p>
                  
                  <div className="flex items-baseline mb-8">
                    <span className="text-5xl font-extrabold text-gray-900">{plan.price}</span>
                    <span className="text-gray-500 ml-2 text-sm font-semibold">/ month</span>
                  </div>

                  <hr className="border-gray-100 mb-8" />

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <span className="text-emerald-500 font-bold mr-2 text-lg">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={user?.packageStatus === 'seized' && !isCurrent}
                  className={`w-full py-3 rounded-xl font-bold transition-all text-center ${
                    isCurrent 
                      ? 'bg-emerald-100 text-emerald-800 cursor-default'
                      : plan.popular
                        ? 'bg-[#8B4513] text-white hover:bg-[#6f370f] shadow-md'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  } disabled:opacity-50`}
                >
                  {isCurrent ? 'Current Plan' : 'Select Plan'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
