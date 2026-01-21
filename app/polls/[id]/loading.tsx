export default function PollDetailLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-4xl">
        {/* Header Skeleton */}
        <div className="mb-10 animate-pulse">
          <div className="h-5 bg-white/10 rounded w-32 mb-6"></div>
          <div className="h-4 bg-white/10 rounded w-48 mb-3"></div>
          <div className="h-12 bg-white/10 rounded w-3/4"></div>
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 animate-pulse">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl"></div>
                <div>
                  <div className="h-8 bg-white/10 rounded w-16 mb-1"></div>
                  <div className="h-4 bg-white/10 rounded w-20"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Results Skeleton */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 mb-8 animate-pulse">
          <div className="h-8 bg-white/10 rounded w-48 mb-6"></div>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/10 rounded"></div>
                    <div className="h-6 bg-white/10 rounded w-48"></div>
                  </div>
                  <div className="h-5 bg-white/10 rounded w-24"></div>
                </div>
                <div className="h-10 bg-white/10 rounded-xl"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Skeleton */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 mb-8 animate-pulse">
          <div className="h-8 bg-white/10 rounded w-40 mb-4"></div>
          <div className="space-y-3">
            <div className="h-5 bg-white/10 rounded w-64"></div>
            <div className="h-5 bg-white/10 rounded w-32"></div>
            <div className="h-5 bg-white/10 rounded w-48"></div>
          </div>
        </div>

        {/* Navigation Skeleton */}
        <div className="flex gap-4">
          <div className="flex-1 h-12 bg-purple-500/20 rounded-xl animate-pulse"></div>
          <div className="flex-1 h-12 bg-white/10 rounded-xl animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
