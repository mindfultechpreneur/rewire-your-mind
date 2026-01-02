'use client';

import { useState, useEffect } from 'react';
import { 
  getJournalEntries, 
  createJournalEntry, 
  updateJournalEntry, 
  deleteJournalEntry 
} from '@/lib/actions/journal';
import { exportToCSV, getTodayInToronto, formatDate } from '@/lib/utils';

type JournalEntry = {
  id: string;
  title: string;
  body: string;
  entry_date: string;
  created_at: string;
};

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    body: '',
    entry_date: getTodayInToronto(),
  });

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    setLoading(true);
    const result = await getJournalEntries();
    if (result.data) {
      setEntries(result.data);
      setIsPremium(result.isPremium || false);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim() || !formData.body.trim()) {
      setError('Title and body are required');
      return;
    }

    const result = editingId
      ? await updateJournalEntry(editingId, formData)
      : await createJournalEntry(formData);

    if (result.error) {
      setError(result.error);
    } else {
      setShowForm(false);
      setEditingId(null);
      setFormData({ title: '', body: '', entry_date: getTodayInToronto() });
      loadEntries();
    }
  };

  const handleEdit = (entry: JournalEntry) => {
    setEditingId(entry.id);
    setFormData({
      title: entry.title,
      body: entry.body,
      entry_date: entry.entry_date,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      const result = await deleteJournalEntry(id);
      if (!result.error) {
        loadEntries();
      }
    }
  };

  const handleExport = () => {
    if (entries.length > 0) {
      exportToCSV(entries);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ title: '', body: '', entry_date: getTodayInToronto() });
    setError('');
  };

  return (
    <div className="min-h-screen p-4 pb-24">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center py-6">
          <h1 className="text-4xl font-bold bg-gradient-sunset bg-clip-text text-transparent mb-2">
            Journal
          </h1>
          <p className="text-text-secondary">
            {isPremium ? 'Unlimited entries' : `Last 7 entries (${entries.length}/7)`}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex-1"
          >
            {showForm ? 'Cancel' : '+ New Entry'}
          </button>
          {entries.length > 0 && (
            <button onClick={handleExport} className="btn-secondary">
              Export CSV
            </button>
          )}
        </div>

        {/* Entry Form */}
        {showForm && (
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold mb-4">
              {editingId ? 'Edit Entry' : 'New Entry'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-3 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="entry_date" className="block text-sm font-medium mb-2">
                  Date
                </label>
                <input
                  id="entry_date"
                  type="date"
                  value={formData.entry_date}
                  onChange={(e) => setFormData({ ...formData, entry_date: e.target.value })}
                  className="input-field w-full"
                  required
                />
              </div>

              <div>
                <label htmlFor="title" className="block text-sm font-medium mb-2">
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field w-full"
                  placeholder="Entry title..."
                  required
                />
              </div>

              <div>
                <label htmlFor="body" className="block text-sm font-medium mb-2">
                  Entry
                </label>
                <textarea
                  id="body"
                  value={formData.body}
                  onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                  rows={8}
                  className="input-field w-full resize-none"
                  placeholder="Write your thoughts..."
                  required
                />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1">
                  {editingId ? 'Update Entry' : 'Save Entry'}
                </button>
                <button type="button" onClick={handleCancel} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Entries List */}
        {loading ? (
          <div className="glass-card p-8 text-center">
            <p className="text-text-secondary">Loading...</p>
          </div>
        ) : entries.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <div className="text-4xl mb-3">📝</div>
            <p className="text-text-secondary">No journal entries yet</p>
            <p className="text-sm text-text-secondary mt-2">
              Start writing to track your journey
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <div key={entry.id} className="glass-card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{entry.title}</h3>
                    <p className="text-sm text-text-secondary">
                      {formatDate(entry.entry_date)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(entry)}
                      className="p-2 rounded-lg bg-surface-purple hover:bg-vivid-violet/20 transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
                <p className="text-text-secondary whitespace-pre-wrap leading-relaxed">
                  {entry.body}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
