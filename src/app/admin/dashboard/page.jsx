"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const { showNotification } = useNotification();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);

  // Settings State
  const [settings, setSettings] = useState({
    contactEmail: '',
    contactPhone: '',
    contactAddress: '',
  });
  const [settingsSaving, setSettingsSaving] = useState(false);

  useEffect(() => {
    if (!authLoading) {
      if (!user || user.role !== 'admin') {
        showNotification('Unauthorized. Admin access required.', 'error');
        router.push('/');
      }
    }
  }, [user, authLoading, router, showNotification]);

  // Fetch Users
  const fetchUsers = async () => {
    try {
      setUsersLoading(true);
      const res = await fetch('/api/admin/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users || []);
      } else {
        showNotification('Failed to load users list', 'error');
      }
    } catch (err) {
      console.error(err);
      showNotification('Error loading users list', 'error');
    } finally {
      setUsersLoading(false);
    }
  };

  // Fetch Settings
  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.settings) {
          setSettings({
            contactEmail: data.settings.contactEmail || '',
            contactPhone: data.settings.contactPhone || '',
            contactAddress: data.settings.contactAddress || '',
          });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchUsers();
      fetchSettings();
    }
  }, [user]);

  const handleDeleteUser = async (userId, userFullName) => {
    if (!confirm(`Are you sure you want to delete user "${userFullName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (res.ok) {
        showNotification(data.message || 'User deleted successfully', 'success');
        fetchUsers();
      } else {
        showNotification(data.error || 'Failed to delete user', 'error');
      }
    } catch (err) {
      console.error(err);
      showNotification('An error occurred while deleting the user.', 'error');
    }
  };

  const handleToggleSeize = async (userId, userFullName, currentStatus) => {
    const action = currentStatus === 'active' ? 'seize' : 'reactivate';
    if (!confirm(`Are you sure you want to ${action} the package for user "${userFullName}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
      });
      const data = await res.json();
      if (res.ok) {
        showNotification(data.message || `Package successfully updated`, 'success');
        fetchUsers();
      } else {
        showNotification(data.error || 'Failed to update package status', 'error');
      }
    } catch (err) {
      console.error(err);
      showNotification('An error occurred while updating the package status.', 'error');
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSettingsSaving(true);

    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok) {
        showNotification('Website settings updated successfully!', 'success');
      } else {
        showNotification(data.error || 'Failed to save settings', 'error');
      }
    } catch (err) {
      console.error(err);
      showNotification('An error occurred while saving website settings.', 'error');
    } finally {
      setSettingsSaving(false);
    }
  };

  if (authLoading || !user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFF8F0" }}>
        <div className="w-12 h-12 border-4 border-[#8B4513] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-6 sm:px-8 font-sans" style={{ backgroundColor: "#FFF8F0" }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-[#4a3f35] tracking-tight font-serif">Admin Control Panel</h1>
            <p className="text-sm text-gray-500 mt-1">Manage users, subscriptions, and main website details.</p>
          </div>
          
          {/* Tab buttons */}
          <div className="flex bg-white rounded-xl p-1 shadow-sm border border-gray-100 self-start sm:self-center">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition ${
                activeTab === 'users' ? 'bg-[#8B4513] text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              User Management
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition ${
                activeTab === 'settings' ? 'bg-[#8B4513] text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Website Settings
            </button>
          </div>
        </div>

        {/* Tab 1: User Directory */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-gray-800">User Directory</h2>
              <button 
                onClick={fetchUsers}
                className="text-xs bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg font-medium transition self-start"
              >
                🔄 Refresh List
              </button>
            </div>

            {usersLoading ? (
              <div className="py-20 flex justify-center">
                <div className="w-10 h-10 border-4 border-[#8B4513] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : users.length === 0 ? (
              <div className="py-20 text-center text-gray-400">
                No users registered in the database yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-[10px] sm:text-xs font-bold text-gray-500 uppercase border-b border-gray-100">
                      <th className="px-6 py-4">User Details</th>
                      <th className="px-6 py-4">Info (Age / Exp)</th>
                      <th className="px-6 py-4">Description</th>
                      <th className="px-6 py-4">Subscription Package</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-gray-700">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div className="font-bold text-gray-900">{u.fullName}</div>
                          <div className="text-gray-500 text-[11px] mt-0.5">@{u.name}</div>
                          <div className="text-gray-500 text-[11px]">{u.email}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div><span className="font-semibold text-gray-600">Age:</span> {u.age || 'N/A'}</div>
                          <div className="mt-0.5"><span className="font-semibold text-gray-600">Exp:</span> {u.experience || 'N/A'}</div>
                        </td>
                        <td className="px-6 py-4 max-w-xs truncate" title={u.description}>
                          {u.description || <span className="text-gray-300 italic">No description</span>}
                        </td>
                        <td className="px-6 py-4">
                          {u.package === 'none' ? (
                            <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                              None
                            </span>
                          ) : (
                            <div className="flex flex-col gap-1">
                              <div>
                                <span className="bg-amber-100 text-[#8B4513] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase border border-amber-200">
                                  {u.package}
                                </span>
                              </div>
                              <div className="text-[10px]">
                                Status:{" "}
                                <span className={`font-bold ${u.packageStatus === 'active' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                  {u.packageStatus.toUpperCase()}
                                </span>
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex flex-wrap items-center justify-end gap-2">
                            {u.package !== 'none' && (
                              <button
                                onClick={() => handleToggleSeize(u.id, u.fullName, u.packageStatus)}
                                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                  u.packageStatus === 'active' 
                                    ? 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                                    : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                }`}
                              >
                                {u.packageStatus === 'active' ? 'Seize Plan' : 'Unseize Plan'}
                              </button>
                            )}
                            
                            <button
                              onClick={() => handleDeleteUser(u.id, u.fullName)}
                              className="px-2.5 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition shadow-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Website Settings */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 max-w-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-800">Website Main Settings</h2>
            </div>
            
            <form onSubmit={handleSaveSettings} className="p-6 space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Main Contact Email</label>
                <input
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => setSettings(prev => ({ ...prev, contactEmail: e.target.value }))}
                  required
                  disabled={settingsSaving}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow disabled:opacity-50 text-sm"
                  style={{ focusRing: "#8B4513" }}
                  placeholder="info@vanillasaffronimports.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Main Contact Phone</label>
                <input
                  type="text"
                  value={settings.contactPhone}
                  onChange={(e) => setSettings(prev => ({ ...prev, contactPhone: e.target.value }))}
                  required
                  disabled={settingsSaving}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow disabled:opacity-50 text-sm"
                  style={{ focusRing: "#8B4513" }}
                  placeholder="+1 (415) 555-0199"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Main Office Address</label>
                <textarea
                  value={settings.contactAddress}
                  onChange={(e) => setSettings(prev => ({ ...prev, contactAddress: e.target.value }))}
                  required
                  disabled={settingsSaving}
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 transition-shadow disabled:opacity-50 text-sm resize-none"
                  style={{ focusRing: "#8B4513" }}
                  placeholder="San Francisco, California, USA"
                />
              </div>

              <button
                type="submit"
                disabled={settingsSaving}
                className="w-full py-4 text-white font-bold text-lg rounded-xl transition-transform hover:scale-[1.02] shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
                style={{ backgroundColor: "#8B4513" }}
              >
                {settingsSaving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving Settings...
                  </>
                ) : (
                  "Save Settings"
                )}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
