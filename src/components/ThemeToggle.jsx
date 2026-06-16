import React from 'react';
import { motion } from 'motion/react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

/**
 * Animated theme switch button.
 */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useApp();

  return (
    <button
      onClick={toggleTheme}
      className="p-3 rounded-full bg-white/10 dark:bg-slate-800/40 border border-white/20 dark:border-slate-700/30 backdrop-blur-md text-white hover:bg-white/20 dark:hover:bg-slate-700/50 transition-all duration-300 shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'light' ? 0 : 360 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className="flex items-center justify-center"
      >
        {theme === 'light' ? (
          <FiMoon className="w-5 h-5 text-sky-200" />
        ) : (
          <FiSun className="w-5 h-5 text-amber-400" />
        )}
      </motion.div>
    </button>
  );
}
