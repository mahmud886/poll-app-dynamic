'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, Episode, Poll } from '@/lib/api';

export default function EpisodePollsPage() {
  const params = useParams();
  const router = useRouter();
  const episodeId = parseInt(params.id as string, 10);
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [voting, setVoting] = useState<number | null>(null);

  const fetchData = async () => {
    if (isNaN(episodeId) || episodeId <= 0) {
      setError(`Invalid episode ID: ${params.id}`);
      setLoading(false);
      return;
    }

    try {
      setError(null);
      const [episodeData, pollsData] = await Promise.all([
        api.getEpisode(episodeId),
        api.getPollsByEpisode(episodeId),
      ]);
      setEpisode(episodeData);
      setPolls(pollsData);
    } catch (err) {
      console.error(`Failed to fetch episode ${episodeId}:`, err);
      setError(err instanceof Error ? err.message : 'Failed to fetch episode data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [episodeId]);

  const handleVote = async (pollId: number, optionId: number) => {
    setVoting(pollId);
    try {
      await api.vote(pollId, optionId);
      await fetchData();
      router.refresh();
    } catch (err) {
      console.error('Failed to vote:', err);
    } finally {
      setVoting(null);
    }
  };

  const getTotalVotes = (poll: Poll) => {
    return poll.options.reduce((sum, opt) => sum + opt.votes, 0);
  };

  const getPercentage = (votes: number, total: number) => {
    if (total === 0) return 0;
    return ((votes / total) * 100).toFixed(1);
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

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 max-w-md text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">⚠️</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Error Loading Episode
            </h2>
            <p className="text-gray-400 mb-6">{error}</p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/episodes"
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all"
              >
                Back to Episodes
              </Link>
              <button
                onClick={() => {
                  setLoading(true);
                  fetchData();
                }}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-all border border-white/10"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!episode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 max-w-md text-center">
            <h2 className="text-2xl font-bold text-white mb-2">
              Episode Not Found
            </h2>
            <p className="text-gray-400 mb-6">
              The episode you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
              href="/episodes"
              className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all"
            >
              Back to Episodes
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

      <div className="relative container mx-auto px-4 py-12 max-w-4xl">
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
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm font-bold border border-purple-500/30">
                  S{episode.season}E{episode.episodeNumber}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
                {episode.title}
              </h1>
              <p className="text-gray-400 max-w-2xl">
                {episode.description}
              </p>
            </div>
            <Link
              href={`/episodes/${episodeId}/polls/create`}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25 whitespace-nowrap"
            >
              + Create Poll
            </Link>
          </div>
        </div>

        {/* Polls */}
        <div className="space-y-6">
          {polls.map((poll, index) => {
            const totalVotes = getTotalVotes(poll);
            return (
              <div
                key={poll.id}
                className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
                <div className="p-6">
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-white mb-2">
                      {poll.question}
                    </h2>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        {totalVotes} votes
                      </span>
                      <span>{new Date(poll.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {poll.options.map((option) => {
                      const percentage = getPercentage(option.votes, totalVotes);
                      return (
                        <div key={option.id} className="space-y-2">
                          <button
                            onClick={() => handleVote(poll.id, option.id)}
                            disabled={voting === poll.id}
                            className="w-full text-left px-4 py-3 bg-white/5 hover:bg-purple-500/20 rounded-xl border border-white/10 hover:border-purple-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <span className="font-medium text-white">
                              {option.text}
                            </span>
                          </button>
                          <div className="relative h-8 bg-white/5 rounded-lg overflow-hidden">
                            <div
                              className="absolute h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                            <div className="absolute inset-0 flex items-center justify-between px-3">
                              <span className="text-sm font-medium text-gray-300 z-10">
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

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <Link
                      href={`/polls/${poll.id}`}
                      className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors"
                    >
                      View Full Results
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {polls.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-5xl">📊</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              No polls yet
            </h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Create the first poll for this episode and start collecting votes.
            </p>
            <Link
              href={`/episodes/${episodeId}/polls/create`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25"
            >
              Create First Poll
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
