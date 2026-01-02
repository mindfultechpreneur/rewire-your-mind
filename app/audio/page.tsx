'use client';

import { useState } from 'react';

const audioLibrary = [
  {
    id: 1,
    title: 'Emergency Urge Relief',
    category: 'SOS',
    duration: '5:30',
    url: '/audio/placeholder.mp3',
  },
  {
    id: 2,
    title: 'Quick Reset Technique',
    category: 'SOS',
    duration: '3:45',
    url: '/audio/placeholder.mp3',
  },
  {
    id: 3,
    title: 'Deep Relaxation Induction',
    category: 'Induction',
    duration: '15:00',
    url: '/audio/placeholder.mp3',
  },
  {
    id: 4,
    title: 'Mind Rewiring Session',
    category: 'Induction',
    duration: '20:00',
    url: '/audio/placeholder.mp3',
  },
  {
    id: 5,
    title: 'Restorative Deep Sleep',
    category: 'Deep Sleep',
    duration: '45:00',
    url: '/audio/placeholder.mp3',
  },
  {
    id: 6,
    title: 'Sleep Hypnosis for Recovery',
    category: 'Deep Sleep',
    duration: '60:00',
    url: '/audio/placeholder.mp3',
  },
  {
    id: 7,
    title: 'Subconscious Rewire',
    category: 'Subliminal',
    duration: '30:00',
    url: '/audio/placeholder.mp3',
  },
  {
    id: 8,
    title: 'Habit Breaking Subliminal',
    category: 'Subliminal',
    duration: '25:00',
    url: '/audio/placeholder.mp3',
  },
];

const categoryColors = {
  SOS: 'bg-red-500/20 border-red-500/50 text-red-300',
  Induction: 'bg-vivid-violet/20 border-vivid-violet/50 text-vivid-violet',
  'Deep Sleep': 'bg-blue-500/20 border-blue-500/50 text-blue-300',
  Subliminal: 'bg-vivid-orange/20 border-vivid-orange/50 text-vivid-orange',
};

export default function AudioPage() {
  const [currentPlaying, setCurrentPlaying] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'SOS', 'Induction', 'Deep Sleep', 'Subliminal'];
  const filteredAudio = filter === 'All' 
    ? audioLibrary 
    : audioLibrary.filter(item => item.category === filter);

  const handlePlay = (id: number) => {
    if (currentPlaying === id) {
      setCurrentPlaying(null);
    } else {
      setCurrentPlaying(id);
    }
  };

  return (
    <div className="min-h-screen p-4 pb-24">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center py-6">
          <h1 className="text-4xl font-bold bg-gradient-sunset bg-clip-text text-transparent mb-2">
            Audio Library
          </h1>
          <p className="text-text-secondary">
            Tools for recovery and relaxation
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl whitespace-nowrap font-medium transition-all ${
                filter === cat
                  ? 'bg-gradient-button text-white shadow-glow-pink'
                  : 'bg-surface-purple text-text-secondary border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Audio Items */}
        <div className="space-y-4">
          {filteredAudio.map((audio) => (
            <div key={audio.id} className="glass-card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">{audio.title}</h3>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-2 py-1 rounded-lg border ${
                        categoryColors[audio.category as keyof typeof categoryColors]
                      }`}
                    >
                      {audio.category}
                    </span>
                    <span className="text-sm text-text-secondary">
                      {audio.duration}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handlePlay(audio.id)}
                  className={`p-3 rounded-full transition-all ${
                    currentPlaying === audio.id
                      ? 'bg-vivid-pink text-white shadow-glow-pink'
                      : 'bg-surface-purple text-text-secondary hover:bg-vivid-violet/20'
                  }`}
                >
                  {currentPlaying === audio.id ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>
              </div>

              {currentPlaying === audio.id && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <audio
                    controls
                    className="w-full"
                    autoPlay
                    onEnded={() => setCurrentPlaying(null)}
                  >
                    <source src={audio.url} type="audio/mpeg" />
                    Your browser does not support the audio element.
                  </audio>
                  <p className="text-xs text-text-secondary mt-2 text-center">
                    Note: Add your MP3 files to /public/audio/ folder
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredAudio.length === 0 && (
          <div className="glass-card p-8 text-center">
            <p className="text-text-secondary">No audio files in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}
