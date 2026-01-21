'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, Episode } from '@/lib/api';

export default function CreatePollStandalonePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [selectedEpisodeId, setSelectedEpisodeId] = useState<number | null>(null);
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState([{ text: '', description: '' }, { text: '', description: '' }, { text: '', description: '' }, { text: '', description: '' }]);
  const [fetchingEpisodes, setFetchingEpisodes] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEpisodes = async () => {
      try {
        const data = await api.getEpisodes();
        setEpisodes(data);
        if (data.length > 0) {
          setSelectedEpisodeId(data[0].id);
        }
      } catch (err) {
        console.error('Failed to fetch episodes:', err);
        setError('Failed to fetch episodes. Please try again.');
      } finally {
        setFetchingEpisodes(false);
      }
    };
    fetchEpisodes();
  }, []);

  const handleAddOption = () => {
    setOptions([...options, { text: '', description: '' }]);
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleOptionChange = (index: number, field: 'text' | 'description', value: string) => {
    const newOptions = [...options];
    newOptions[index][field] = value;
    setOptions(newOptions);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedEpisodeId) {
      setError('Please select an episode');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const filteredOptions = options.filter((opt) => opt.text.trim() !== '');

      if (filteredOptions.length < 2) {
        setError('Please provide at least 2 options');
        setLoading(false);
        return;
      }

      const pollData = {
        episodeId: selectedEpisodeId,
        question,
        options: filteredOptions.map((opt, index) => ({
          id: index + 1,
          text: opt.text,
          description: opt.description || undefined,
          votes: 0,
        })),
        createdAt: new Date().toISOString(),
      };

      await api.createPoll(pollData);
      router.push(`/episodes/${selectedEpisodeId}/polls`);
      router.refresh();
    } catch (err) {
      console.error('Failed to create poll:', err);
      setError('Failed to create poll. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedEpisode = episodes.find(ep => ep.id === selectedEpisodeId);

  if (fetchingEpisodes) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400">Loading episodes...</p>
          </div>
        </div>
      </div>
    );
  }

  if (episodes.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 max-w-md">
            <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">📺</span>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">
              No episodes available
            </h1>
            <p className="text-gray-400 mb-6">
              Please create an episode first before creating a poll.
            </p>
            <Link
              href="/episodes/create"
              className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25"
            >
              Create Episode
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
            href="/polls"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Polls
          </Link>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Create New Poll
          </h1>
          <p className="text-xl text-gray-400">
            Select an episode and create a poll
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
          {/* Episode Selection */}
          <div className="mb-6">
            <label
              htmlFor="episode"
              className="block text-sm font-semibold text-gray-300 mb-2"
            >
              Select Episode
            </label>
            <select
              id="episode"
              value={selectedEpisodeId || ''}
              onChange={(e) => setSelectedEpisodeId(parseInt(e.target.value))}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white transition-all"
              required
            >
              {episodes.map((episode) => (
                <option key={episode.id} value={episode.id} className="bg-slate-800">
                  S{episode.season}E{episode.episodeNumber} - {episode.title}
                </option>
              ))}
            </select>
            {selectedEpisode && (
              <p className="mt-2 text-sm text-gray-500">
                {selectedEpisode.description}
              </p>
            )}
          </div>

          {/* Poll Question */}
          <div className="mb-6">
            <label
              htmlFor="question"
              className="block text-sm font-semibold text-gray-300 mb-2"
            >
              Poll Question
            </label>
            <input
              type="text"
              id="question"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-500 transition-all"
              placeholder="What's your question?"
            />
          </div>

          {/* Poll Options */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-300 mb-3">
              Options
            </label>
            <div className="space-y-4">
              {options.map((option, index) => (
                <div key={index} className="p-4 bg-white/5 border border-white/10 rounded-xl">
                  <div className="flex items-start gap-2 mb-2">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={option.text}
                        onChange={(e) => handleOptionChange(index, 'text', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-500 transition-all"
                        placeholder={`Option ${index + 1}`}
                      />
                    </div>
                    {options.length > 2 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveOption(index)}
                        className="px-4 py-3 bg-red-500/20 text-red-300 rounded-xl hover:bg-red-500/30 transition-all border border-red-500/30"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <textarea
                    value={option.description}
                    onChange={(e) => handleOptionChange(index, 'description', e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-500 transition-all resize-none"
                    placeholder="Description (optional)"
                    rows={2}
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleAddOption}
              className="w-full mt-3 px-4 py-3 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl font-medium transition-all border border-white/10"
            >
              + Add Option
            </button>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25 disabled:shadow-none"
            >
              {loading ? 'Creating...' : 'Create Poll'}
            </button>
            <Link
              href="/polls"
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
