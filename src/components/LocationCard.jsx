import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FiCopy, FiCheck, FiShare2, FiHeart } from 'react-icons/fi';

/**
 * Renders the primary details of the geolocated IP or domain.
 */
export default function LocationCard() {
  const { currentLocation, addFavorite, removeFavorite, isFavorite } = useApp();
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  if (!currentLocation) return null;

  const { ip, city, region, country, postalCode, timezone, isp, lat, lng } = currentLocation;
  const isFav = isFavorite(ip);

  // Copy IP Address to clipboard
  const handleCopy = () => {
    navigator.clipboard.writeText(ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Share Geolocation information
  const handleShare = () => {
    const infoString = `IP: ${ip}\nLocation: ${city}, ${region}, ${country} (${postalCode})\nTimezone: ${timezone}\nISP: ${isp}\nCoordinates: ${lat}, ${lng}`;

    if (navigator.share) {
      navigator
        .share({
          title: 'IP Address Tracker Geolocation',
          text: infoString,
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      navigator.clipboard.writeText(infoString);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  // Add/remove favorite toggle handler
  const handleFavoriteToggle = () => {
    if (isFav) {
      removeFavorite(ip);
    } else {
      addFavorite(currentLocation);
    }
  };

  return (
    <div className="w-full relative">
      {/* Demo Mode Fallback tag */}
      {currentLocation.isDemo && (
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-amber-500/95 dark:bg-amber-600/90 text-slate-950 font-bold text-[10px] uppercase tracking-wider px-3.5 py-1 rounded-full shadow-lg z-20 select-none animate-pulse">
          Demo Mode Fallback
        </div>
      )}

      {/* Glassmorphism details card container */}
      <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-100 dark:border-slate-800/80 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl relative flex flex-col md:flex-row justify-between z-10 transition-all duration-300">
        
        {/* Save to Favorites toggle button */}
        <button
          onClick={handleFavoriteToggle}
          className={`absolute top-4 right-4 p-2 rounded-full border transition-all cursor-pointer ${
            isFav
              ? 'bg-rose-500/10 border-rose-500/30 text-rose-500 shadow-md scale-110'
              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-700/60 border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
          title={isFav ? 'Remove from Favorites' : 'Add to Favorites'}
          aria-label={isFav ? 'Remove from Favorites' : 'Add to Favorites'}
        >
          <FiHeart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Info Grid columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-y-6 md:gap-y-0 w-full divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800/50">
          
          {/* Column 1: IP Address */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left px-2 md:px-6 md:pl-0">
            <span className="text-[10px] md:text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 md:mb-2">
              IP Address
            </span>
            <div className="flex items-center justify-center md:justify-start flex-wrap gap-1.5 max-w-full">
              <span className="text-lg md:text-xl lg:text-2xl font-bold text-slate-800 dark:text-slate-100 break-all leading-tight">
                {ip}
              </span>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-700/60 border border-slate-100 dark:border-slate-850 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                title="Copy IP Address"
                aria-label="Copy IP Address"
              >
                {copied ? <FiCheck className="w-3.5 h-3.5 text-emerald-500" /> : <FiCopy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Column 2: Location */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left px-2 md:px-6 pt-5 md:pt-0">
            <span className="text-[10px] md:text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 md:mb-2">
              Location
            </span>
            <div className="flex items-center justify-center md:justify-start flex-wrap gap-1.5 max-w-full">
              <span className="text-lg md:text-xl lg:text-2xl font-bold text-slate-800 dark:text-slate-100 break-words leading-tight">
                {city}, {region}
              </span>
              <button
                onClick={handleShare}
                className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-700/60 border border-slate-100 dark:border-slate-850 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                title="Share Location"
                aria-label="Share Location Details"
              >
                {shared ? <FiCheck className="w-3.5 h-3.5 text-emerald-500" /> : <FiShare2 className="w-3.5 h-3.5" />}
              </button>
            </div>
            {country && (
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-widest">
                {country} {postalCode && `(${postalCode})`}
              </span>
            )}
          </div>

          {/* Column 3: Timezone */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left px-2 md:px-6 pt-5 md:pt-0">
            <span className="text-[10px] md:text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 md:mb-2">
              Timezone
            </span>
            <span className="text-lg md:text-xl lg:text-2xl font-bold text-slate-800 dark:text-slate-100 break-all leading-tight">
              {timezone}
            </span>
          </div>

          {/* Column 4: ISP */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left px-2 md:px-6 md:pr-0 pt-5 md:pt-0">
            <span className="text-[10px] md:text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 md:mb-2">
              ISP
            </span>
            <span className="text-lg md:text-xl lg:text-2xl font-bold text-slate-800 dark:text-slate-100 break-words leading-tight">
              {isp}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
