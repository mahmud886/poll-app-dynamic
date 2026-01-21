// Reusable skeleton components for loading states

export function CardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 animate-pulse">
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
    </div>
  );
}

export function EpisodeCardSkeleton() {
  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 border-gray-100 dark:border-gray-700 p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-16 h-8 bg-violet-200 dark:bg-violet-900/30 rounded-lg"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
          </div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
        </div>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
        <div className="h-9 bg-violet-200 dark:bg-violet-900/30 rounded-lg w-32"></div>
      </div>
    </div>
  );
}

export function PollCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 border-gray-100 dark:border-gray-700 p-6 animate-pulse">
      <div className="mb-6">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
      </div>
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-16 bg-gray-100 dark:bg-gray-700/50 rounded-xl"></div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 mx-auto"></div>
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border-2 border-gray-100 dark:border-gray-700 animate-pulse">
      <div className="flex items-center justify-between mb-2">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
        <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
      </div>
      <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded w-20"></div>
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <div className="p-4 rounded-xl border-2 border-gray-100 dark:border-gray-700 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
          </div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        </div>
        <div className="text-right ml-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-16 mb-1"></div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-12"></div>
        </div>
      </div>
    </div>
  );
}

export function SeasonSkeleton() {
  return (
    <div className="mb-12 animate-pulse">
      <div className="mb-6">
        <div className="h-8 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded w-32 mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-48"></div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <EpisodeCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 animate-pulse">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-24 mb-6"></div>
          <div className="h-12 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
        </div>
        <div className="space-y-6">
          <PollCardSkeleton />
          <PollCardSkeleton />
        </div>
      </div>
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="mb-12 animate-pulse">
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-24 mb-6"></div>
      <div className="h-12 bg-gradient-to-r from-violet-200 to-purple-200 dark:from-violet-900/30 dark:to-purple-900/30 rounded w-64 mb-2"></div>
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-96 max-w-full"></div>
    </div>
  );
}

export function ButtonSkeleton({ width = "w-48" }: { width?: string }) {
  return <div className={`h-12 bg-violet-200 dark:bg-violet-900/30 rounded-xl ${width} animate-pulse`}></div>;
}

export function ActionButtonsSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-pulse">
      <ButtonSkeleton width="w-full sm:w-48" />
      <ButtonSkeleton width="w-full sm:w-48" />
    </div>
  );
}
