import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchGeolocation } from '../api/ipifyApi';
import useSearchHistory from '../hooks/useSearchHistory';
import useFavorites from '../hooks/useFavorites';
import useLocalStorage from '../hooks/useLocalStorage';

const AppContext = createContext(null);

/**
 * Context Provider to expose geolocation and application state.
 */
export function AppProvider({ children }) {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Custom hooks
  const { history, addSearch, removeSearch, clearHistory, exportHistory } = useSearchHistory();
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
  
  // Theme state: defaults to 'dark' for premium, vibrant dashboard design
  const [theme, setTheme] = useLocalStorage('theme', 'dark');

  // Load client IP on mount
  useEffect(() => {
    performSearch('');
  }, []);

  // Update HTML class list when theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const performSearch = async (query = '') => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchGeolocation(query);
      setCurrentLocation(data);

      // Add successful search query to history list
      if (query.trim()) {
        addSearch(query.trim());
      }
    } catch (err) {
      console.error('Lookup failed:', err);
      setError(err.message || 'Failed to retrieve location details. Please verify your query.');
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <AppContext.Provider
      value={{
        currentLocation,
        loading,
        error,
        theme,
        toggleTheme,
        performSearch,
        history,
        removeSearch,
        clearHistory,
        exportHistory,
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

/**
 * Custom hook to consume AppContext
 */
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
