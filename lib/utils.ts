// Date utilities for America/Toronto timezone
export function getTodayInToronto(): string {
  const now = new Date();
  const torontoTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Toronto' }));
  return torontoTime.toISOString().split('T')[0];
}

export function formatDate(date: string): string {
  const d = new Date(date + 'T00:00:00');
  return d.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
}

// Calculate streak from check-in dates
export function calculateStreak(dates: string[]): number {
  if (dates.length === 0) return 0;

  const sortedDates = dates.sort((a, b) => b.localeCompare(a));
  const today = getTodayInToronto();
  
  // Check if today or yesterday is the most recent check-in
  const mostRecent = sortedDates[0];
  const yesterday = getYesterday();
  
  if (mostRecent !== today && mostRecent !== yesterday) {
    return 0; // Streak broken
  }

  let streak = 0;
  let currentDate = new Date(today + 'T00:00:00');

  for (const dateStr of sortedDates) {
    const checkDate = dateStr;
    const expectedDate = currentDate.toISOString().split('T')[0];

    if (checkDate === expectedDate) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

function getYesterday(): string {
  const now = new Date();
  const toronto = new Date(now.toLocaleString('en-US', { timeZone: 'America/Toronto' }));
  toronto.setDate(toronto.getDate() - 1);
  return toronto.toISOString().split('T')[0];
}

// Calculate Brain Rewire Level (0-100)
export function calculateBrainLevel(checkinCount: number, journalCount: number): number {
  const points = (checkinCount * 10) + (journalCount * 5);
  return Math.min(100, points);
}

// Export journal entries to CSV
export function exportToCSV(entries: Array<{ title: string; body: string; entry_date: string; created_at: string }>) {
  const headers = ['Date', 'Title', 'Body', 'Created At'];
  const rows = entries.map(entry => [
    entry.entry_date,
    `"${entry.title.replace(/"/g, '""')}"`,
    `"${entry.body.replace(/"/g, '""')}"`,
    entry.created_at
  ]);

  const csv = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `journal-export-${getTodayInToronto()}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
}
