import { getRecentCheckins, getTodayCheckin } from '@/lib/actions/checkin';
import { getJournalEntries } from '@/lib/actions/journal';
import { getUserProfile } from '@/lib/actions/user';
import { calculateStreak, calculateBrainLevel, getTodayInToronto } from '@/lib/utils';
import Link from 'next/link';

export default async function DashboardPage() {
  const [todayCheckinRes, checkinsRes, journalRes, profileRes] = await Promise.all([
    getTodayCheckin(),
    getRecentCheckins(),
    getJournalEntries(),
    getUserProfile(),
  ]);

  const todayCheckin = todayCheckinRes.data;
  const checkins = checkinsRes.data || [];
  const journals = journalRes.data || [];
  const profile = profileRes.data;
  const isPremium = profile?.is_premium || false;

  const checkinDates = checkins.map((c: any) => c.checkin_date);
  const streak = calculateStreak(checkinDates);
  const brainLevel = calculateBrainLevel(checkins.length, journals.length);
  const today = getTodayInToronto();
  const isCheckedInToday = todayCheckin !== null;

  return (
    <div className="min-h-screen p-4 pb-24">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-6">
          <h1 className="text-4xl font-bold bg-gradient-sunset bg-clip-text text-transparent mb-2">
            Dashboard
          </h1>
          <p className="text-text-secondary">
            {new Date(today).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>

        {/* Today's Check-in Status */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-2xl">✓</span>
            Today's Check-in
          </h2>
          {isCheckedInToday ? (
            <div className="bg-green-500/10 border border-green-500/50 rounded-xl p-4">
              <p className="text-green-400 font-semibold text-center">
                ✅ Completed! Great job staying on track.
              </p>
            </div>
          ) : (
            <div>
              <p className="text-text-secondary mb-4">
                You haven't checked in today yet.
              </p>
              <Link href="/checkin" className="btn-primary block text-center">
                Complete Daily Check-in
              </Link>
            </div>
          )}
        </div>

        {/* Streak */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-2xl">🔥</span>
            Current Streak
          </h2>
          <div className="text-center">
            <div className="text-6xl font-bold bg-gradient-sunset bg-clip-text text-transparent">
              {streak}
            </div>
            <p className="text-text-secondary mt-2">
              {streak === 1 ? 'day' : 'days'} in a row
            </p>
          </div>
        </div>

        {/* Brain Rewire Level */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-2xl">🧠</span>
            Brain Rewire Level
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Progress</span>
              <span className="font-semibold">{brainLevel}%</span>
            </div>
            <div className="h-4 bg-surface-purple rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-sunset transition-all duration-500"
                style={{ width: `${brainLevel}%` }}
              />
            </div>
            <p className="text-xs text-text-secondary">
              {isPremium ? (
                <>Premium: Unlimited progress tracking</>
              ) : (
                <>Free: Last 7 days ({checkins.length} check-ins, {journals.length} journals)</>
              )}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-4">
            <div className="text-text-secondary text-sm mb-1">Check-ins</div>
            <div className="text-3xl font-bold text-vivid-pink">{checkins.length}</div>
          </div>
          <div className="glass-card p-4">
            <div className="text-text-secondary text-sm mb-1">Journal Entries</div>
            <div className="text-3xl font-bold text-vivid-orange">{journals.length}</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {!isCheckedInToday && (
              <Link href="/checkin" className="btn-primary block text-center">
                Daily Check-in
              </Link>
            )}
            <Link href="/journal" className="btn-secondary block text-center">
              Write Journal Entry
            </Link>
            <Link href="/audio" className="btn-secondary block text-center">
              Browse Audio Library
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
