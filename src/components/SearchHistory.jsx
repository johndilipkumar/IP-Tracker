import React from 'react';
import { useApp } from '../context/AppContext';
import { FiClock, FiTrash2, FiDownload, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Sliding sidebar component for managing search query history.
 */
export default function SearchHistory({ isOpen, onClose }) {
  const { history, performSearch, removeSearch, clearHistory, exportHistory } = useApp();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 transition-opacity cursor-pointer"
          />

          {/* Sidebar Drawer container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white/95 dark:bg-slate-900/95 border-l border-slate-200 dark:border-slate-800/80 backdrop-blur-xl shadow-2xl z-50 p-6 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <FiClock className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Search History</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 cursor-pointer transition-colors"
                aria-label="Close Search History"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto py-4 space-y-2.5">
              {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-center text-slate-450 dark:text-slate-500">
                  <FiClock className="w-8 h-8 mb-2 opacity-40 animate-pulse" />
                  <p className="text-sm font-medium">No recent searches yet.</p>
                </div>
              ) : (
                history.map((query, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-205 dark:border-slate-800/40 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-all duration-200"
                  >
                    <button
                      onClick={() => {
                        performSearch(query);
                        onClose();
                      }}
                      className="flex-1 text-left font-semibold text-sm text-slate-700 dark:text-slate-300 truncate hover:text-indigo-650 dark:hover:text-cyan-400 cursor-pointer"
                    >
                      {query}
                    </button>
                    <button
                      onClick={() => removeSearch(query)}
                      className="p-1.5 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 dark:hover:text-red-400 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-850 transition-all cursor-pointer"
                      title="Delete query"
                      aria-label={`Delete ${query} from history`}
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {history.length > 0 && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-3 flex-shrink-0">
                <button
                  onClick={exportHistory}
                  className="flex items-center justify-center space-x-1.5 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-850 font-bold text-xs text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                  title="Export to JSON"
                >
                  <FiDownload className="w-3.5 h-3.5" />
                  <span>Export</span>
                </button>
                <button
                  onClick={clearHistory}
                  className="flex items-center justify-center space-x-1.5 py-2.5 px-4 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/10 dark:hover:bg-red-950/25 border border-red-100 dark:border-red-900/30 font-bold text-xs text-red-600 dark:text-red-400 transition-colors cursor-pointer"
                  title="Clear history"
                >
                  <FiTrash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
