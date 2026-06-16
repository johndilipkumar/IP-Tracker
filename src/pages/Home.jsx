import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import SearchBar from '../components/SearchBar';
import LocationCard from '../components/LocationCard';
import MapView from '../components/MapView';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';
import ThemeToggle from '../components/ThemeToggle';
import SearchHistory from '../components/SearchHistory';
import Favorites from '../components/Favorites';
import { FiClock, FiHeart } from 'react-icons/fi';
import desktopBg from '../assets/pattern-bg-desktop.png';
import mobileBg from '../assets/pattern-bg-mobile.png';

/**
 * Orchestrator dashboard layout.
 */
export default function Home() {
  const { loading, error, performSearch } = useApp();
  const [historyOpen, setHistoryOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col font-sans overflow-hidden text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Top Banner section */}
      <header className="relative bg-slate-900 overflow-visible z-20 flex-shrink-0">
        
        {/* Background Images with picture queries */}
        <div className="absolute inset-0 select-none pointer-events-none">
          <picture>
            <source media="(min-width: 768px)" srcSet={desktopBg} />
            <img
              src={mobileBg}
              alt="Pattern background header banner"
              className="w-full h-full object-cover opacity-80 mix-blend-overlay"
            />
          </picture>
          {/* Subtle vignette/contrast enhancer */}
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/50 via-indigo-950/20 to-transparent" />
        </div>

        {/* Contents grid container */}
        <div className="relative max-w-7xl mx-auto px-6 pt-6 pb-32 md:pt-8 md:pb-28 flex flex-col items-center">
          
          {/* Top Options Bar */}
          <div className="w-full flex justify-between items-center mb-6 md:mb-8">
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight select-none">
              IP Tracker
            </h1>

            <div className="flex items-center space-x-2 md:space-x-3">
              {/* History Drawer button */}
              <button
                onClick={() => setHistoryOpen(true)}
                className="p-2.5 md:p-3 rounded-full bg-white/10 dark:bg-slate-800/40 border border-white/20 dark:border-slate-700/30 backdrop-blur-md text-white hover:bg-white/20 dark:hover:bg-slate-700/50 transition-all shadow-lg cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-cyan-400"
                title="Search History"
                aria-label="Open Search History Drawer"
              >
                <FiClock className="w-5 h-5" />
              </button>

              {/* Favorites Drawer button */}
              <button
                onClick={() => setFavoritesOpen(true)}
                className="p-2.5 md:p-3 rounded-full bg-white/10 dark:bg-slate-800/40 border border-white/20 dark:border-slate-700/30 backdrop-blur-md text-white hover:bg-white/20 dark:hover:bg-slate-700/50 transition-all shadow-lg cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-cyan-400"
                title="Favorites"
                aria-label="Open Favorites Drawer"
              >
                <FiHeart className="w-5 h-5" />
              </button>

              {/* Light/Dark Toggle */}
              <ThemeToggle />
            </div>
          </div>

          {/* Search bar input wrapper */}
          <SearchBar />

          {/* Geolocation Cards overlaid absolute bottom of header */}
          <div className="absolute left-6 right-6 bottom-0 translate-y-1/2 max-w-5xl mx-auto z-30">
            {loading ? (
              <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-100 dark:border-slate-800/80 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl">
                <LoadingSkeleton />
              </div>
            ) : error ? (
              <div className="flex justify-center">
                <ErrorState message={error} onRetry={() => performSearch('')} />
              </div>
            ) : (
              <LocationCard />
            )}
          </div>

        </div>
      </header>

      {/* Main Map Viewport */}
      <main className="flex-1 relative z-10 w-full min-h-0">
        <MapView />
      </main>

      {/* Slide-out Panel Overlays */}
      <SearchHistory isOpen={historyOpen} onClose={() => setHistoryOpen(false)} />
      <Favorites isOpen={favoritesOpen} onClose={() => setFavoritesOpen(false)} />

    </div>
  );
}
