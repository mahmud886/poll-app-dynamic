import Link from 'next/link';
import { api } from '@/lib/api';

export default async function StatsPage() {
  const [episodes, polls] = await Promise.all([
    api.getEpisodes(),
    api.getPolls(),
  ]);

  const totalVotes = polls.reduce(
    (sum, poll) => sum + poll.options.reduce((s, opt) => s + opt.votes, 0),
    0
  );

  const totalOptions = polls.reduce((sum, poll) => sum + poll.options.length, 0);

  // Get top polls by votes
  const topPolls = [...polls]
    .map(poll => ({
      ...poll,
      totalVotes: poll.options.reduce((sum, opt) => sum + opt.votes, 0),
    }))
    .sort((a, b) => b.totalVotes - a.totalVotes)
    .slice(0, 5);

  // Group episodes by season
  const seasons = episodes.reduce((acc, ep) => {
    if (!acc[ep.season]) acc[ep.season] = [];
    acc[ep.season].push(ep);
    return acc;
  }, {} as Record<number, typeof episodes>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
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
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Statistics
          </h1>
          <p className="text-xl text-gray-400">
            Platform overview and analytics
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">📺</span>
            </div>
            <div className="text-4xl font-black text-white mb-1">{episodes.length}</div>
            <div className="text-gray-400">Episodes</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <div className="text-4xl font-black text-white mb-1">{polls.length}</div>
            <div className="text-gray-400">Polls</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">🗳️</span>
            </div>
            <div className="text-4xl font-black text-white mb-1">{totalVotes}</div>
            <div className="text-gray-400">Total Votes</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">📁</span>
            </div>
            <div className="text-4xl font-black text-white mb-1">{Object.keys(seasons).length}</div>
            <div className="text-gray-400">Seasons</div>
          </div>
        </div>

        {/* Top Polls */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 mb-12 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center">
              <span className="text-xl">🏆</span>
            </div>
            <h2 className="text-2xl font-bold text-white">
              Top Polls by Votes
            </h2>
          </div>
          {topPolls.length > 0 ? (
            <div className="space-y-4">
              {topPolls.map((poll, index) => (
                <Link
                  key={poll.id}
                  href={`/polls/${poll.id}`}
                  className="block p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/30 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <span className={`text-2xl font-bold ${
                        index === 0 ? 'text-yellow-400' :
                        index === 1 ? 'text-gray-400' :
                        index === 2 ? 'text-orange-400' :
                        'text-gray-600'
                      }`}>
                        #{index + 1}
                      </span>
                      <div>
                        <div className="font-semibold text-white mb-1">
                          {poll.question}
                        </div>
                        <div className="text-sm text-gray-500">
                          {poll.options.length} options
                        </div>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-2xl font-bold text-purple-400">
                        {poll.totalVotes}
                      </div>
                      <div className="text-xs text-gray-500">votes</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📊</span>
              </div>
              <p className="text-gray-400">No polls created yet</p>
            </div>
          )}
        </div>

        {/* Season Summary */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 mb-12 animate-fade-in" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <span className="text-xl">📺</span>
            </div>
            <h2 className="text-2xl font-bold text-white">
              Episodes by Season
            </h2>
          </div>
          {Object.keys(seasons).length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(seasons).map(([season, eps]) => (
                <div
                  key={season}
                  className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20"
                >
                  <div className="text-lg font-bold text-purple-400 mb-1">
                    Season {season}
                  </div>
                  <div className="text-4xl font-black text-white mb-1">
                    {eps.length}
                  </div>
                  <div className="text-sm text-gray-400">
                    episodes
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📺</span>
              </div>
              <p className="text-gray-400">No episodes created yet</p>
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap gap-4 justify-center animate-fade-in" style={{ animationDelay: '400ms' }}>
          <Link
            href="/episodes"
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-2xl font-semibold transition-all shadow-lg shadow-purple-500/25 hover:scale-105"
          >
            View Episodes
          </Link>
          <Link
            href="/polls"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-semibold transition-all border border-white/20 hover:border-white/40"
          >
            View Polls
          </Link>
          <Link
            href="/episodes/create"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-semibold transition-all border border-white/20 hover:border-white/40"
          >
            Create Episode
          </Link>
        </div>
      </div>
    </div>
  );
}
