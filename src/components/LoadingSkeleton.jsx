import React from 'react';

/**
 * Loading Skeleton UI.
 */
export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-y-6 md:gap-y-0 w-full animate-pulse">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="flex flex-col items-center md:items-start space-y-2 md:space-y-3 px-4 md:px-8 py-2 md:border-r last:border-r-0 border-slate-200/50 dark:border-slate-800/20"
        >
          {/* Label block */}
          <div className="h-3 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
          {/* Value block */}
          <div className="h-6 w-36 bg-slate-300 dark:bg-slate-700 rounded" />
        </div>
      ))}
    </div>
  );
}
