'use client';

import { useState, useEffect } from 'react';
import { submitCheckin, getTodayCheckin } from '@/lib/actions/checkin';
import { useRouter } from 'next/navigation';

export default function CheckinPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [alreadyCheckedIn, setAlreadyCheckedIn] = useState(false);

  const [formData, setFormData] = useState({
    urge_intensity: 5,
    mood: 'neutral' as 'calm' | 'anxious' | 'low' | 'energized' | 'neutral',
    deads_delay: false,
    deads_escape: false,
    deads_accept: false,
    deads_dispute: false,
    deads_substitute: false,
    notes: '',
  });

  useEffect(() => {
    getTodayCheckin().then((res) => {
      if (res.data) {
        setAlreadyCheckedIn(true);
        setFormData({
          urge_intensity: res.data.urge_intensity,
          mood: res.data.mood,
          deads_delay: res.data.deads_delay,
          deads_escape: res.data.deads_escape,
          deads_accept: res.data.deads_accept,
          deads_dispute: res.data.deads_dispute,
          deads_substitute: res.data.deads_substitute,
          notes: res.data.notes || '',
        });
      }
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await submitCheckin(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      setSuccess(true);
      setTimeout(() => {
        router.push('/dashboard');
        router.refresh();
      }, 1500);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="glass-card p-8 text-center max-w-md">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-green-400 mb-2">Check-in Saved!</h2>
          <p className="text-text-secondary">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pb-24">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center py-6">
          <h1 className="text-4xl font-bold bg-gradient-sunset bg-clip-text text-transparent mb-2">
            Daily Check-in
          </h1>
          <p className="text-text-secondary">
            {alreadyCheckedIn ? 'Update your check-in for today' : 'Track your progress today'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-3 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Urge Intensity */}
          <div className="glass-card p-6">
            <label className="block text-lg font-semibold mb-4">
              Urge Intensity (0-10)
            </label>
            <div className="space-y-3">
              <input
                type="range"
                min="0"
                max="10"
                value={formData.urge_intensity}
                onChange={(e) =>
                  setFormData({ ...formData, urge_intensity: parseInt(e.target.value) })
                }
                className="w-full h-3 bg-surface-purple rounded-full appearance-none cursor-pointer accent-vivid-pink"
              />
              <div className="text-center">
                <span className="text-4xl font-bold bg-gradient-sunset bg-clip-text text-transparent">
                  {formData.urge_intensity}
                </span>
              </div>
              <div className="flex justify-between text-xs text-text-secondary">
                <span>No urges</span>
                <span>Extreme</span>
              </div>
            </div>
          </div>

          {/* Mood */}
          <div className="glass-card p-6">
            <label className="block text-lg font-semibold mb-4">
              How are you feeling?
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'calm', emoji: '😌', label: 'Calm' },
                { value: 'anxious', emoji: '😰', label: 'Anxious' },
                { value: 'low', emoji: '😔', label: 'Low' },
                { value: 'energized', emoji: '⚡', label: 'Energized' },
                { value: 'neutral', emoji: '😐', label: 'Neutral' },
              ].map((mood) => (
                <button
                  key={mood.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, mood: mood.value as any })}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.mood === mood.value
                      ? 'border-vivid-pink bg-vivid-pink/10'
                      : 'border-white/10 hover:border-vivid-violet/50'
                  }`}
                >
                  <div className="text-3xl mb-1">{mood.emoji}</div>
                  <div className="text-sm font-medium">{mood.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* DEADS */}
          <div className="glass-card p-6">
            <label className="block text-lg font-semibold mb-4">
              Did you use DEADS today?
            </label>
            <div className="space-y-3">
              {[
                { key: 'deads_delay', label: 'Delay' },
                { key: 'deads_escape', label: 'Escape' },
                { key: 'deads_accept', label: 'Accept' },
                { key: 'deads_dispute', label: 'Dispute' },
                { key: 'deads_substitute', label: 'Substitute' },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-center gap-3 p-3 rounded-xl border border-white/10 hover:border-vivid-violet/30 cursor-pointer transition-all"
                >
                  <input
                    type="checkbox"
                    checked={formData[item.key as keyof typeof formData] as boolean}
                    onChange={(e) =>
                      setFormData({ ...formData, [item.key]: e.target.checked })
                    }
                    className="w-5 h-5 rounded border-vivid-violet/50 text-vivid-pink focus:ring-vivid-pink focus:ring-offset-0"
                  />
                  <span className="font-medium">{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="glass-card p-6">
            <label htmlFor="notes" className="block text-lg font-semibold mb-4">
              Notes (Optional)
            </label>
            <textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="input-field w-full resize-none"
              placeholder="Any thoughts, challenges, or wins today..."
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Saving...' : alreadyCheckedIn ? 'Update Check-in' : 'Complete Check-in'}
          </button>
        </form>
      </div>
    </div>
  );
}
