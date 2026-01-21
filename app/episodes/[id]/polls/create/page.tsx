'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { api, Episode } from '@/lib/api';

export default function CreatePollPage() {
  const router = useRouter();
  const params = useParams();
  const episodeId = parseInt(params.id as string);
  const [loading, setLoading] = useState(false);
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEpisode = async () => {
      try {
        const data = await api.getEpisode(episodeId);
        setEpisode(data);
      } catch (err) {
        console.error('Failed to fetch episode:', err);
      }
    };
    fetchEpisode();
  }, [episodeId]);

  const handleAddOption = () => {
    setOptions([...options, '']);
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const filteredOptions = options.filter((opt) => opt.trim() !== '');

      if (filteredOptions.length < 2) {
        setError('Please provide at least 2 options');
        setLoading(false);
        return;
      }

      const pollData = {
        episodeId,
        question,
        options: filteredOptions.map((text, index) => ({
          id: index + 1,
          text,
          votes: 0,
        })),
        createdAt: new Date().toISOString(),
      };

      await api.createPoll(pollData);
      router.push(`/episodes/${episodeId}/polls`);
      router.refresh();
    } catch (err) {
      console.error('Failed to create poll:', err);
      setError('Failed to create poll. Please try again.');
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
            href={`/episodes/${episodeId}/polls`}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Episode Polls
          </Link>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Create Poll
          </h1>
          {episode && (
            <p className="text-xl text-gray-400">
              For: {episode.title} (S{episode.season}E{episode.episodeNumber})
            </p>
          )}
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

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-300 mb-3">
              Options
            </label>
            <div className="space-y-3">
              {options.map((option, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-500 transition-all"
                    placeholder={`Option ${index + 1}`}
                  />
                  {options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(index)}
                      className="px-4 py-2 bg-red-500/20 text-red-300 rounded-xl hover:bg-red-500/30 transition-all border border-red-500/30"
                    >
                      Remove
                    </button>
                  )}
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

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25 disabled:shadow-none"
            >
              {loading ? 'Creating...' : 'Create Poll'}
            </button>
            <Link
              href={`/episodes/${episodeId}/polls`}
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
