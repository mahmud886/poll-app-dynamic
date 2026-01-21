'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, Poll, Episode } from '@/lib/api';

export default function AllPollsPage() {
  const router = useRouter();
  const [polls, setPolls] = useState<Poll[]>([]);
  const [episodes, setEpisodes] = useState<Record<number, Episode>>({});
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState<number | null>(null);

  const fetchData = async () => {
    try {
      const [pollsData, episodesData] = await Promise.all([
        api.getPolls(),
        api.getEpisodes(),
      ]);
      setPolls(pollsData);

      const episodesMap = episodesData.reduce((acc, episode) => {
        acc[episode.id] = episode;
        return acc;
      }, {} as Record<number, Episode>);
      setEpisodes(episodesMap);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleVote = async (pollId: number, optionId: number) => {
    setVoting(pollId);
    try {
      await api.vote(pollId, optionId);
      await fetchData();
      router.refresh();
    } catch (error) {
      console.error('Failed to vote:', error);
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
            <p className="text-gray-400">Loading polls...</p>
          </div>
        </div>
      </div>
    );
  }

  const totalVotesAll = polls.reduce((sum, poll) => sum + getTotalVotes(poll), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
                All Polls
              </h1>
              <p className="text-xl text-gray-400">
                Browse and vote on all active polls
              </p>
            </div>
            <Link
              href="/polls/create"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25 whitespace-nowrap hover:scale-105"
            >
              + Create Poll
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
              <div>
                <div className="text-3xl font-black text-white">{polls.length}</div>
                <div className="text-gray-400 text-sm">Total Polls</div>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🗳️</span>
              </div>
              <div>
                <div className="text-3xl font-black text-white">{totalVotesAll}</div>
                <div className="text-gray-400 text-sm">Total Votes</div>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">📺</span>
              </div>
              <div>
                <div className="text-3xl font-black text-white">{Object.keys(episodes).length}</div>
                <div className="text-gray-400 text-sm">Episodes</div>
              </div>
            </div>
          </div>
        </div>

        {/* Polls Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {polls.map((poll, index) => {
            const totalVotes = getTotalVotes(poll);
            const episode = episodes[poll.episodeId];

            return (
              <div
                key={poll.id}
                className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/30 transition-all animate-fade-in"
                style={{ animationDelay: `${(index + 2) * 50}ms` }}
              >
                <div className="h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500"></div>
                <div className="p-6">
                  <div className="mb-4">
                    {episode && (
                      <Link
                        href={`/episodes/${episode.id}/polls`}
                        className="text-sm font-medium text-purple-400 hover:text-purple-300 mb-1 inline-block transition-colors"
                      >
                        {episode.title} (S{episode.season}E{episode.episodeNumber})
                      </Link>
                    )}
                    <h2 className="text-lg font-bold text-white">
                      {poll.question}
                    </h2>
                    <div className="text-sm text-gray-500 mt-1">
                      {totalVotes} votes • {new Date(poll.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {poll.options.map((option) => {
                      const percentage = getPercentage(option.votes, totalVotes);
                      return (
                        <div key={option.id}>
                          <button
                            onClick={() => handleVote(poll.id, option.id)}
                            disabled={voting === poll.id}
                            className="w-full text-left px-3 py-2 bg-white/5 hover:bg-purple-500/20 rounded-lg border border-white/10 hover:border-purple-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                          >
                            <span className="font-medium text-white">
                              {option.text}
                            </span>
                          </button>
                          <div className="relative h-6 bg-white/5 rounded mt-1 overflow-hidden">
                            <div
                              className="absolute h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                            <div className="absolute inset-0 flex items-center justify-between px-2 text-xs">
                              <span className="font-medium text-gray-300 z-10">
                                {option.votes}
                              </span>
                              <span className="font-bold text-white z-10">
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
                      View Details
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
              Create your first poll to start collecting votes from your audience.
            </p>
            <Link
              href="/polls/create"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25"
            >
              Create Your First Poll
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
