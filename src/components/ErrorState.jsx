import React from 'react';
import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';
import { motion } from 'motion/react';

/**
 * Renders errors from API requests with an optional retry button.
 */
export default function ErrorState({ message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-lg p-5 bg-red-500/10 dark:bg-red-950/20 border border-red-500/20 dark:border-red-900/30 backdrop-blur-md rounded-2xl flex items-center space-x-4 shadow-xl text-red-600 dark:text-red-400"
    >
      <div className="p-3 bg-red-500/20 dark:bg-red-900/30 rounded-xl flex-shrink-0">
        <FiAlertTriangle className="w-6 h-6" />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-xs uppercase tracking-wider text-red-700 dark:text-red-300">Lookup Failed</h4>
        <p className="text-sm font-medium mt-1 leading-normal">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="p-3 bg-red-500/25 hover:bg-red-500/35 dark:bg-red-900/30 dark:hover:bg-red-900/50 rounded-xl transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400"
          aria-label="Retry Search"
        >
          <FiRefreshCw className="w-5 h-5 hover:rotate-180 transition-transform duration-500" />
        </button>
      )}
    </motion.div>
  );
}
