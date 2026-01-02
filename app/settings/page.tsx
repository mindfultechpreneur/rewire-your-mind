'use client';

import { useState, useEffect } from 'react';
import { getUserProfile, deleteAllUserData, signOut } from '@/lib/actions/user';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const result = await getUserProfile();
    if (result.data) {
      setProfile(result.data);
    }
    setLoading(false);
  };

  const handleDeleteData = async () => {
    const confirmed = confirm(
      'Are you ABSOLUTELY SURE you want to delete all your check-ins and journal entries? This action cannot be undone!'
    );

    if (!confirmed) return;

    const doubleCheck = confirm(
      'This is your final warning. All your progress data will be permanently deleted. Continue?'
    );

    if (!doubleCheck) return;

    setDeleting(true);
    const result = await deleteAllUserData();

    if (result.error) {
      alert('Error deleting data: ' + result.error);
      setDeleting(false);
    } else {
      alert('All your data has been deleted successfully.');
      router.push('/dashboard');
      router.refresh();
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
    router.refresh();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <p className="text-text-secondary">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pb-24">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center py-6">
          <h1 className="text-4xl font-bold bg-gradient-sunset bg-clip-text text-transparent mb-2">
            Settings
          </h1>
          <p className="text-text-secondary">Manage your account</p>
        </div>

        {/* Account Info */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Account Information</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <span className="text-text-secondary">Email</span>
              <span className="font-medium">{profile?.email}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-text-secondary">Account Type</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                profile?.is_premium
                  ? 'bg-gradient-button text-white'
                  : 'bg-surface-purple text-text-secondary'
              }`}>
                {profile?.is_premium ? 'Premium' : 'Free'}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-text-secondary">Member Since</span>
              <span className="font-medium">
                {new Date(profile?.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        {/* Premium Info */}
        {!profile?.is_premium && (
          <div className="glass-card p-6 border-2 border-vivid-violet/30">
            <h2 className="text-xl font-semibold mb-3">🚀 Upgrade to Premium</h2>
            <ul className="space-y-2 mb-4 text-text-secondary">
              <li className="flex items-center gap-2">
                <span className="text-vivid-pink">✓</span>
                Unlimited check-ins and journal entries
              </li>
              <li className="flex items-center gap-2">
                <span className="text-vivid-pink">✓</span>
                Full progress tracking history
              </li>
              <li className="flex items-center gap-2">
                <span className="text-vivid-pink">✓</span>
                Advanced analytics and insights
              </li>
            </ul>
            <button className="btn-primary w-full" disabled>
              Coming Soon - Stripe Integration
            </button>
          </div>
        )}

        {/* Data Management */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Data Management</h2>
          <p className="text-text-secondary text-sm mb-4">
            This will permanently delete all your check-in history and journal entries. Your account
            will remain active but all progress data will be lost.
          </p>
          <button
            onClick={handleDeleteData}
            disabled={deleting}
            className="w-full py-3 px-6 rounded-xl font-semibold bg-red-500/20 text-red-400 border-2 border-red-500/50 hover:bg-red-500/30 transition-all disabled:opacity-50"
          >
            {deleting ? 'Deleting...' : '🗑️ Delete All My Data'}
          </button>
        </div>

        {/* Account Actions */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Account Actions</h2>
          <button
            onClick={handleSignOut}
            className="btn-secondary w-full"
          >
            Sign Out
          </button>
        </div>

        {/* App Info */}
        <div className="text-center text-text-secondary text-sm space-y-1 pb-4">
          <p>Rewire Your Mind v1.0.0</p>
          <p>Built with Next.js + Supabase</p>
          <p className="text-xs">America/Toronto Timezone</p>
        </div>
      </div>
    </div>
  );
}
