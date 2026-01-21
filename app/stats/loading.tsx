export default function StatsLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-7xl">
        {/* Header Skeleton */}
        <div className="mb-12 animate-pulse">
          <div className="h-5 bg-white/10 rounded w-32 mb-6"></div>
          <div className="h-14 bg-white/10 rounded w-64 mb-4"></div>
          <div className="h-6 bg-white/10 rounded w-48"></div>
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 animate-pulse">
              <div className="w-12 h-12 bg-white/10 rounded-xl mb-4"></div>
              <div className="h-10 bg-white/10 rounded w-16 mb-2"></div>
              <div className="h-4 bg-white/10 rounded w-20"></div>
            </div>
          ))}
        </div>

        {/* Top Polls Skeleton */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 mb-12 animate-pulse">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-white/10 rounded-xl"></div>
            <div className="h-8 bg-white/10 rounded w-48"></div>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-white/10 rounded"></div>
                    <div>
                      <div className="h-5 bg-white/10 rounded w-48 mb-2"></div>
                      <div className="h-4 bg-white/10 rounded w-24"></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="h-8 bg-white/10 rounded w-12 mb-1"></div>
                    <div className="h-3 bg-white/10 rounded w-8"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Season Summary Skeleton */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 animate-pulse">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-white/10 rounded-xl"></div>
            <div className="h-8 bg-white/10 rounded w-48"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <div className="h-5 bg-white/10 rounded w-24 mb-2"></div>
                <div className="h-10 bg-white/10 rounded w-12 mb-1"></div>
                <div className="h-4 bg-white/10 rounded w-16"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
