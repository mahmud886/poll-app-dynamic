import { api } from '@/lib/api';
import Link from 'next/link';

export default async function EpisodesPage() {
  const episodes = await api.getEpisodes();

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
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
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
                Episodes
              </h1>
              <p className="text-xl text-gray-400">
                {episodes.length} episodes across {Object.keys(seasons).length} seasons
              </p>
            </div>
            <div className="flex gap-4">
              <Link
                href="/episodes/create"
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25 hover:shadow-xl hover:scale-105"
              >
                + Create Episode
              </Link>
            </div>
          </div>
        </div>

        {/* Episodes by Season */}
        {Object.entries(seasons)
          .sort(([a], [b]) => Number(a) - Number(b))
          .map(([season, seasonEpisodes], index) => (
            <div key={season} className="mb-16 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center gap-4 mb-8">
                <div className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/30">
                  <h2 className="text-2xl font-bold text-white">
                    Season {season}
                  </h2>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-purple-500/30 to-transparent"></div>
                <span className="text-gray-500 text-sm">
                  {seasonEpisodes.length} episode{seasonEpisodes.length !== 1 ? 's' : ''}
                </span>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {seasonEpisodes
                  .sort((a, b) => a.episodeNumber - b.episodeNumber)
                  .map((episode) => (
                    <div
                      key={episode.id}
                      className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 overflow-hidden hover:bg-white/10"
                    >
                      <div className="h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm font-bold border border-purple-500/30">
                            EP {episode.episodeNumber}
                          </span>
                          <span className="text-gray-500 text-sm">
                            {new Date(episode.releaseDate).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                          {episode.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                          {episode.description}
                        </p>
                        <div className="flex gap-3">
                          <Link
                            href={`/episodes/${episode.id}/polls`}
                            className="flex-1 px-4 py-2.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-xl text-center font-medium transition-colors border border-purple-500/30"
                          >
                            View Polls
                          </Link>
                          <Link
                            href={`/episodes/${episode.id}/polls/create`}
                            className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl text-center font-medium transition-colors border border-white/10"
                          >
                            + Poll
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}

        {episodes.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-5xl">📺</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              No episodes yet
            </h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Get started by creating your first episode. Episodes are the foundation for your polls.
            </p>
            <Link
              href="/episodes/create"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/25"
            >
              Create Your First Episode
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
