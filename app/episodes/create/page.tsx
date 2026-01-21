'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function CreateEpisodePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    season: 1,
    episodeNumber: 1,
    releaseDate: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await api.createEpisode(formData);
      router.push('/episodes');
      router.refresh();
    } catch (err) {
      console.error('Failed to create episode:', err);
      setError('Failed to create episode. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-2xl">
        {/* Header */}
        <div className="mb-10 animate-fade-in">
          <Link
            href="/episodes"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Episodes
          </Link>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Create Episode
          </h1>
          <p className="text-xl text-gray-400">
            Add a new episode to your collection
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 animate-fade-in">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 animate-fade-in"
          style={{ animationDelay: '100ms' }}
        >
          <div className="mb-6">
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-gray-300 mb-2"
            >
              Episode Title
            </label>
            <input
              type="text"
              id="title"
              required
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-500 transition-all"
              placeholder="Enter episode title"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="description"
              className="block text-sm font-semibold text-gray-300 mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
              required
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={4}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-500 transition-all resize-none"
              placeholder="Enter episode description"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label
                htmlFor="season"
                className="block text-sm font-semibold text-gray-300 mb-2"
              >
                Season
              </label>
              <input
                type="number"
                id="season"
                required
                min="1"
                value={formData.season}
                onChange={(e) => {
                  const numValue = parseInt(e.target.value, 10);
                  setFormData({
                    ...formData,
                    season: isNaN(numValue) ? 1 : numValue
                  });
                }}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="episodeNumber"
                className="block text-sm font-semibold text-gray-300 mb-2"
              >
                Episode Number
              </label>
              <input
                type="number"
                id="episodeNumber"
                required
                min="1"
                value={formData.episodeNumber}
                onChange={(e) => {
                  const numValue = parseInt(e.target.value, 10);
                  setFormData({
                    ...formData,
                    episodeNumber: isNaN(numValue) ? 1 : numValue,
                  });
                }}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white transition-all"
              />
            </div>
          </div>

          <div className="mb-8">
            <label
              htmlFor="releaseDate"
              className="block text-sm font-semibold text-gray-300 mb-2"
            >
              Release Date
            </label>
            <input
              type="date"
              id="releaseDate"
              required
              value={formData.releaseDate}
              onChange={(e) =>
                setFormData({ ...formData, releaseDate: e.target.value })
              }
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white transition-all"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25 disabled:shadow-none"
            >
              {loading ? 'Creating...' : 'Create Episode'}
            </button>
            <Link
              href="/episodes"
              className="flex-1 px-6 py-3 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl font-semibold transition-all text-center border border-white/10"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
