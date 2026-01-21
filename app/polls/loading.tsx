export default function PollsLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-7xl">
        {/* Header Skeleton */}
        <div className="mb-12 animate-pulse">
          <div className="h-5 bg-white/10 rounded w-32 mb-6"></div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div className="h-14 bg-white/10 rounded w-48 mb-4"></div>
              <div className="h-6 bg-white/10 rounded w-64"></div>
            </div>
            <div className="h-12 bg-white/10 rounded-xl w-36"></div>
          </div>
        </div>

        {/* Stats Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 animate-pulse">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl"></div>
                <div>
                  <div className="h-8 bg-white/10 rounded w-12 mb-1"></div>
                  <div className="h-4 bg-white/10 rounded w-20"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Polls Grid Skeleton */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden animate-pulse">
              <div className="h-1 bg-white/10"></div>
              <div className="p-6">
                <div className="mb-4">
                  <div className="h-4 bg-white/10 rounded w-32 mb-2"></div>
                  <div className="h-5 bg-white/10 rounded w-full mb-1"></div>
                  <div className="h-4 bg-white/10 rounded w-24"></div>
                </div>
                <div className="space-y-2">
                  {[1, 2, 3].map((j) => (
                    <div key={j}>
                      <div className="h-10 bg-white/10 rounded-lg mb-1"></div>
                      <div className="h-6 bg-white/10 rounded"></div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="h-5 bg-white/10 rounded w-24"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
