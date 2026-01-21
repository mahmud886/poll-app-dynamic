'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api, Poll, Episode } from '@/lib/api';

export default function PollDetailsPage() {
  const params = useParams();
  const pollId = parseInt(params.id as string);
  const [poll, setPoll] = useState<Poll | null>(null);
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pollData = await api.getPoll(pollId);
        setPoll(pollData);

        const episodeData = await api.getEpisode(pollData.episodeId);
        setEpisode(episodeData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [pollId]);

  const getTotalVotes = (poll: Poll) => {
    return poll.options.reduce((sum, opt) => sum + opt.votes, 0);
  };

  const getPercentage = (votes: number, total: number) => {
    if (total === 0) return 0;
    return ((votes / total) * 100).toFixed(1);
  };

  const getWinner = (poll: Poll) => {
    if (!poll.options.length) return null;
    return poll.options.reduce((max, opt) =>
      opt.votes > max.votes ? opt : max
    , poll.options[0]);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!poll) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 max-w-md text-center">
            <h1 className="text-2xl font-bold text-white mb-2">Poll not found</h1>
            <p className="text-gray-400 mb-6">The poll you&apos;re looking for doesn&apos;t exist.</p>
            <Link
              href="/polls"
              className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all"
            >
              Back to Polls
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalVotes = getTotalVotes(poll);
  const winner = getWinner(poll);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="mb-10 animate-fade-in">
          <Link
            href="/polls"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to All Polls
          </Link>
          {episode && (
            <Link
              href={`/episodes/${episode.id}/polls`}
              className="block text-sm font-medium text-purple-400 hover:text-purple-300 mb-3 transition-colors"
            >
              {episode.title} (S{episode.season}E{episode.episodeNumber})
            </Link>
          )}
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            {poll.question}
          </h1>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-10 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🗳️</span>
              </div>
              <div>
                <div className="text-3xl font-black text-white">{totalVotes}</div>
                <div className="text-gray-400 text-sm">Total Votes</div>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">📋</span>
              </div>
              <div>
                <div className="text-3xl font-black text-white">{poll.options.length}</div>
                <div className="text-gray-400 text-sm">Options</div>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <div className="text-lg font-bold text-white line-clamp-1">{winner?.text || 'N/A'}</div>
                <div className="text-gray-400 text-sm">Leading</div>
              </div>
            </div>
          </div>
        </div>

        {/* Poll Results */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 mb-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <h2 className="text-2xl font-bold text-white mb-6">
            Results Breakdown
          </h2>
          <div className="space-y-6">
            {poll.options
              .sort((a, b) => b.votes - a.votes)
              .map((option, index) => {
                const percentage = getPercentage(option.votes, totalVotes);
                const isWinner = winner?.id === option.id && totalVotes > 0;

                return (
                  <div key={option.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <span className={`text-2xl font-bold ${
                          index === 0 ? 'text-yellow-400' :
                          index === 1 ? 'text-gray-400' :
                          index === 2 ? 'text-orange-400' :
                          'text-gray-600'
                        }`}>
                          #{index + 1}
                        </span>
                        <span className={`font-semibold text-lg ${
                          isWinner ? 'text-emerald-400' : 'text-white'
                        }`}>
                          {option.text}
                          {isWinner && ' 🏆'}
                        </span>
                      </div>
                      <span className="text-gray-400">
                        {option.votes} votes ({percentage}%)
                      </span>
                    </div>

                    <div className="relative h-10 bg-white/5 rounded-xl overflow-hidden">
                      <div
                        className={`absolute h-full transition-all duration-700 ease-out rounded-xl ${
                          isWinner
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                            : 'bg-gradient-to-r from-purple-500 to-pink-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                      <div className="absolute inset-0 flex items-center justify-between px-4">
                        <span className="text-sm font-semibold text-white z-10">
                          {option.votes} votes
                        </span>
                        <span className="text-sm font-bold text-white z-10">
                          {percentage}%
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Poll Info */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 mb-8 animate-fade-in" style={{ animationDelay: '300ms' }}>
          <h2 className="text-2xl font-bold text-white mb-4">
            Poll Information
          </h2>
          <div className="space-y-3 text-gray-400">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-medium">Created:</span>
              <span>{new Date(poll.createdAt).toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
              </svg>
              <span className="font-medium">Poll ID:</span>
              <span>#{poll.id}</span>
            </div>
            {episode && (
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="font-medium">Episode:</span>
                <Link
                  href={`/episodes/${episode.id}/polls`}
                  className="text-purple-400 hover:text-purple-300 transition-colors"
                >
                  {episode.title}
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-4 animate-fade-in" style={{ animationDelay: '400ms' }}>
          {episode && (
            <Link
              href={`/episodes/${episode.id}/polls`}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all text-center shadow-lg shadow-purple-500/25"
            >
              Back to Episode Polls
            </Link>
          )}
          <Link
            href="/polls"
            className="flex-1 px-6 py-3 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl font-semibold transition-all text-center border border-white/10"
          >
            View All Polls
          </Link>
        </div>
      </div>
    </div>
  );
}
