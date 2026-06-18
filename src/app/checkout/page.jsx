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

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
    cardHolderName: '',
  });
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'cardNumber') {
      const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      const matches = v.match(/\d{4,16}/g);
      const match = (matches && matches[0]) || '';
      const parts = [];

      for (let i = 0, len = match.length; i < len; i += 4) {
        parts.push(match.substring(i, i + 4));
      }

      if (parts.length > 0) {
        setCardDetails(prev => ({ ...prev, cardNumber: parts.join(' ') }));
      } else {
        setCardDetails(prev => ({ ...prev, cardNumber: v.substring(0, 19) }));
      }
    } 
    else if (name === 'cardExpiry') {
      const v = value.replace(/[^0-9]/g, '');
      if (v.length >= 2) {
        setCardDetails(prev => ({ ...prev, cardExpiry: `${v.substring(0, 2)}/${v.substring(2, 4)}` }));
      } else {
        setCardDetails(prev => ({ ...prev, cardExpiry: v }));
      }
    }
    else if (name === 'cardCVC') {
      const v = value.replace(/[^0-9]/g, '').substring(0, 4);
      setCardDetails(prev => ({ ...prev, cardCVC: v }));
    }
    else {
      setCardDetails(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/user/package', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan,
          cardDetails,
        }),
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
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Cardholder Name</label>
            <input
              type="text"
              name="cardHolderName"
              value={cardDetails.cardHolderName}
              onChange={handleChange}
              required
              disabled={submitting}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow disabled:opacity-50"
              style={{ focusRing: "#8B4513" }}
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Card Number</label>
            <input
              type="text"
              name="cardNumber"
              value={cardDetails.cardNumber}
              onChange={handleChange}
              required
              disabled={submitting}
              maxLength="19"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow disabled:opacity-50"
              style={{ focusRing: "#8B4513" }}
              placeholder="4111 2222 3333 4444"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Expiration Date</label>
              <input
                type="text"
                name="cardExpiry"
                value={cardDetails.cardExpiry}
                onChange={handleChange}
                required
                disabled={submitting}
                maxLength="5"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow disabled:opacity-50"
                style={{ focusRing: "#8B4513" }}
                placeholder="MM/YY"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">CVC</label>
              <input
                type="password"
                name="cardCVC"
                value={cardDetails.cardCVC}
                onChange={handleChange}
                required
                disabled={submitting}
                maxLength="4"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow disabled:opacity-50"
                style={{ focusRing: "#8B4513" }}
                placeholder="•••"
              />
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-xs text-gray-500 text-center">
            🔒 Your transaction is secure. Card information is stored for testing purposes.
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 text-white font-bold text-lg rounded-xl transition-transform hover:scale-[1.02] shadow-md mt-4 disabled:opacity-50 flex items-center justify-center gap-2"
            style={{ backgroundColor: "#8B4513" }}
          >
            {submitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing Payment...
              </>
            ) : (
              `Pay & Subscribe`
            )}
          </button>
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
