import React from 'react';
import { useApp } from '../context/AppContext';
import { FiHeart, FiTrash2, FiMapPin, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Sliding sidebar component for managing favorite locations.
 */
export default function Favorites({ isOpen, onClose }) {
  const { favorites, performSearch, removeFavorite } = useApp();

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

          {/* Drawer Sidebar container */}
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
                <FiHeart className="w-5 h-5 text-rose-505 fill-rose-500 text-rose-550" />
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Favorites</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 cursor-pointer transition-colors"
                aria-label="Close Favorites"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* List content */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {favorites.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-center text-slate-450 dark:text-slate-500">
                  <FiHeart className="w-8 h-8 mb-2 text-rose-500/20 animate-pulse" />
                  <p className="text-sm font-medium">No saved bookmarks yet.</p>
                  <p className="text-xs text-slate-400 mt-1 max-w-[200px]">
                    Click the heart icon on any details card to save the location here.
                  </p>
                </div>
              ) : (
                favorites.map((fav) => (
                  <div
                    key={fav.ip}
                    className="group relative flex flex-col p-4 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-800/40 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between pr-8">
                      <button
                        onClick={() => {
                          performSearch(fav.ip);
                          onClose();
                        }}
                        className="text-left cursor-pointer"
                      >
                        <h4 className="font-bold text-slate-850 dark:text-slate-100 text-sm hover:text-indigo-650 dark:hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                          <FiMapPin className="w-3.5 h-3.5 text-indigo-500 dark:text-cyan-400 flex-shrink-0" />
                          <span>{fav.name}</span>
                        </h4>
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 font-mono">{fav.ip}</p>
                      </button>

                      {/* Delete Bookmark */}
                      <button
                        onClick={() => removeFavorite(fav.ip)}
                        className="absolute top-4 right-4 p-1.5 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-850 transition-all cursor-pointer"
                        title="Delete from Favorites"
                        aria-label={`Delete ${fav.name} from favorites`}
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Meta */}
                    <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/50 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-400 dark:text-slate-500">
                      <span>ISP: <strong className="text-slate-650 dark:text-slate-400 font-semibold">{fav.isp}</strong></span>
                      <span>TZ: <strong className="text-slate-650 dark:text-slate-400 font-semibold">{fav.timezone}</strong></span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
