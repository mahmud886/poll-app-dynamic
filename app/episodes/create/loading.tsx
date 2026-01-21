export default function CreateEpisodeLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-2xl">
        {/* Header Skeleton */}
        <div className="mb-10 animate-pulse">
          <div className="h-5 bg-white/10 rounded w-36 mb-6"></div>
          <div className="h-12 bg-white/10 rounded w-64 mb-4"></div>
          <div className="h-6 bg-white/10 rounded w-48"></div>
        </div>

        {/* Form Skeleton */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 animate-pulse">
          <div className="space-y-6">
            <div>
              <div className="h-4 bg-white/10 rounded w-24 mb-2"></div>
              <div className="h-12 bg-white/10 rounded-xl"></div>
            </div>
            <div>
              <div className="h-4 bg-white/10 rounded w-24 mb-2"></div>
              <div className="h-32 bg-white/10 rounded-xl"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="h-4 bg-white/10 rounded w-16 mb-2"></div>
                <div className="h-12 bg-white/10 rounded-xl"></div>
              </div>
              <div>
                <div className="h-4 bg-white/10 rounded w-28 mb-2"></div>
                <div className="h-12 bg-white/10 rounded-xl"></div>
              </div>
            </div>
            <div>
              <div className="h-4 bg-white/10 rounded w-24 mb-2"></div>
              <div className="h-12 bg-white/10 rounded-xl"></div>
            </div>
            <div className="flex gap-4 pt-4">
              <div className="flex-1 h-12 bg-purple-500/20 rounded-xl"></div>
              <div className="flex-1 h-12 bg-white/10 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
