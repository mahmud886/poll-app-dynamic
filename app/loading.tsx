export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <main className="relative container mx-auto px-4 py-20">
        {/* Hero Skeleton */}
        <div className="text-center mb-20 animate-pulse">
          <div className="h-8 bg-white/10 rounded-full w-64 mx-auto mb-6"></div>
          <div className="h-20 bg-white/10 rounded w-96 mx-auto mb-6"></div>
          <div className="h-6 bg-white/10 rounded w-80 mx-auto"></div>
        </div>

        {/* Cards Skeleton */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 animate-pulse">
              <div className="w-16 h-16 bg-white/10 rounded-2xl mb-6"></div>
              <div className="h-8 bg-white/10 rounded w-32 mb-3"></div>
              <div className="h-4 bg-white/10 rounded w-full mb-2"></div>
              <div className="h-4 bg-white/10 rounded w-3/4 mb-6"></div>
              <div className="h-5 bg-white/10 rounded w-28"></div>
            </div>
          ))}
        </div>

        {/* Buttons Skeleton */}
        <div className="flex flex-wrap justify-center gap-4">
          <div className="h-14 bg-white/10 rounded-2xl w-40 animate-pulse"></div>
          <div className="h-14 bg-white/10 rounded-2xl w-32 animate-pulse"></div>
        </div>
      </main>
    </div>
  );
}
