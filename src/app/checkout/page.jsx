"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

function CheckoutContent() {
  const { user, refreshUser, loading: authLoading } = useAuth();
  const { showNotification } = useNotification();
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan');

  
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        showNotification('You must be logged in to view checkout', 'warning');
        router.push('/login');
        return;
      }
      if (user.role === 'admin') {
        showNotification('Admins cannot access checkout', 'error');
        router.push('/');
        return;
      }
      if (user.packageStatus === 'seized') {
        showNotification('Your subscription has been suspended by admin. Please contact support.', 'error');
        router.push('/pricing');
        return;
      }
    }
  }, [user, authLoading, router, showNotification]);

  const planName = plan ? plan.toUpperCase() : '';
  const isValidPlan = ['basic', 'standard', 'premium'].includes(plan);

  useEffect(() => {
    if (!authLoading && !isValidPlan) {
      showNotification('Invalid plan selected', 'error');
      router.push('/pricing');
    }
  }, [isValidPlan, authLoading, router, showNotification]);

  if (authLoading || !user || !isValidPlan) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFF8F0" }}>
        <div className="w-12 h-12 border-4 border-[#8B4513] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/user/package', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      });

      const data = await res.json();
      if (res.ok) {
        showNotification(data.message || `Subscribed to ${planName} successfully!`, 'success');
        await refreshUser();
        router.push('/');
        router.refresh();
      } else {
        showNotification(data.error || 'Payment failed. Please check your credentials.', 'error');
      }
    } catch (err) {
      console.error(err);
      showNotification('An error occurred. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-16 px-8 flex justify-center items-center" style={{ backgroundColor: "#FFF8F0" }}>
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl max-w-lg w-full">
        <h2 className="text-3xl font-bold font-serif mb-2 text-center text-[#4a3f35]">Secure Checkout</h2>
        <p className="text-gray-500 text-center mb-8">
          You are subscribing to the <span className="font-bold text-[#8B4513] uppercase">{planName}</span> plan.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
                <p role="note">Demo checkout. No payment will be charged.</p>
                <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 text-white font-bold text-lg rounded-xl transition-transform hover:scale-[1.02] shadow-md mt-4 disabled:opacity-50 flex items-center justify-center gap-2"
            style={{ backgroundColor: "#8B4513" }}
          >Confirm demo checkout</button>
              </form>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFF8F0" }}>
        <div className="w-12 h-12 border-4 border-[#8B4513] border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
