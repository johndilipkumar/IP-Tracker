import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { FiX, FiSearch } from 'react-icons/fi';
import { motion, AnimatePresence } from 'motion/react';
import arrowIcon from '../assets/icon-arrow.svg';

/**
 * Search Bar component to capture and validate IP addresses or domains.
 */
export default function SearchBar() {
  const { performSearch, loading, history } = useApp();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [validationError, setValidationError] = useState('');
  const containerRef = useRef(null);

  // Validate query inputs
  const validateInput = (value) => {
    if (!value.trim()) {
      return 'Please enter an IP address or domain name';
    }

    const ipPattern = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
    const ipv6Pattern = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$|^([0-9a-fA-F]{1,4}:){1,7}:|^([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}$/;
    const domainPattern = /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

    const trimmed = value.trim();
    if (ipPattern.test(trimmed) || ipv6Pattern.test(trimmed) || domainPattern.test(trimmed)) {
      return '';
    }

    return 'Please enter a valid IPv4, IPv6, or domain name (e.g., 8.8.8.8 or google.com)';
  };

  // Handle input type changes
  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    setValidationError(''); // clear error while typing

    if (val.trim()) {
      const filtered = history.filter((item) =>
        item.toLowerCase().includes(val.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions(history.slice(0, 5));
      setShowSuggestions(true);
    }
  };

  // Submit the search
  const handleSubmit = (e) => {
    e.preventDefault();
    const errorMsg = validateInput(query);
    if (errorMsg) {
      setValidationError(errorMsg);
      return;
    }

    performSearch(query.trim());
    setShowSuggestions(false);
  };

  // Suggestion item selection
  const handleSuggestionClick = (item) => {
    setQuery(item);
    performSearch(item);
    setShowSuggestions(false);
  };

  // Close suggestions dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="w-full max-w-xl relative z-40">
      <form onSubmit={handleSubmit} className="relative flex items-stretch">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => {
            if (query.trim() && suggestions.length > 0) {
              setShowSuggestions(true);
            } else if (!query.trim() && history.length > 0) {
              setSuggestions(history.slice(0, 5));
              setShowSuggestions(true);
            }
          }}
          placeholder="Search for any IP address or domain..."
          className="w-full px-5 py-4 pr-16 rounded-l-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl font-medium text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 transition-all text-sm md:text-base"
          aria-label="Search IP address or domain"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSuggestions([]);
              setShowSuggestions(false);
              setValidationError('');
            }}
            className="absolute right-16 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1"
            aria-label="Clear text"
          >
            <FiX className="w-5 h-5" />
          </button>
        )}

        <button
          type="submit"
          disabled={loading}
          className="px-6 rounded-r-2xl bg-slate-900 dark:bg-cyan-500 hover:bg-slate-850 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-all shadow-xl flex items-center justify-center cursor-pointer border border-transparent disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400"
          aria-label="Submit search query"
        >
          {loading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white dark:border-slate-950 border-t-transparent dark:border-t-transparent rounded-full"
            />
          ) : (
            <img src={arrowIcon} alt="Arrow Icon" className="w-3 h-3 hover:scale-110 transition-transform" />
          )}
        </button>
      </form>

      {/* Validation Message popup */}
      <AnimatePresence>
        {validationError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-0 right-0 top-full mt-2 text-red-500 dark:text-red-400 text-xs md:text-sm bg-red-50/95 dark:bg-red-950/80 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-xl backdrop-blur-sm shadow-md"
          >
            {validationError}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Autocomplete suggestion dropdown */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 shadow-2xl backdrop-blur-md overflow-hidden max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60"
          >
            <li className="px-4 py-2 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-950/20">
              Recent Lookups
            </li>
            {suggestions.map((item, index) => (
              <li key={index}>
                <button
                  type="button"
                  onClick={() => handleSuggestionClick(item)}
                  className="w-full text-left px-5 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300 font-medium transition-colors text-sm flex items-center justify-between group cursor-pointer"
                >
                  <span>{item}</span>
                  <FiSearch className="opacity-0 group-hover:opacity-100 text-indigo-500 dark:text-cyan-400 transition-opacity" />
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
