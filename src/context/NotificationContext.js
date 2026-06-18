"use client";

import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const showNotification = useCallback((message, type = 'success') => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);

    // Auto dismiss after 3.5 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3500);
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      
      {/* Toast Container */}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {notifications.map((n) => {
          let bgColor = 'bg-white/95 border-l-4 border-blue-500 text-blue-900';
          let icon = 'ℹ️';

          if (n.type === 'success') {
            bgColor = 'bg-white/95 border-l-4 border-emerald-500 text-emerald-900';
            icon = '✅';
          } else if (n.type === 'error') {
            bgColor = 'bg-white/95 border-l-4 border-rose-500 text-rose-900';
            icon = '❌';
          } else if (n.type === 'warning') {
            bgColor = 'bg-white/95 border-l-4 border-amber-500 text-amber-900';
            icon = '⚠️';
          }

          return (
            <div
              key={n.id}
              onClick={() => removeNotification(n.id)}
              className={`flex items-start gap-3 p-4 rounded-xl shadow-xl border border-gray-100 pointer-events-auto cursor-pointer transform transition-all duration-300 hover:scale-[1.02] backdrop-blur-md ${bgColor}`}
              style={{
                animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              }}
            >
              <span className="text-xl flex-shrink-0">{icon}</span>
              <div className="flex-1 text-sm font-medium pr-2">{n.message}</div>
              <button 
                className="text-gray-400 hover:text-gray-600 text-xs font-bold leading-none p-1"
                onClick={(e) => {
                  e.stopPropagation();
                  removeNotification(n.id);
                }}
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>

      <style jsx global>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
}
