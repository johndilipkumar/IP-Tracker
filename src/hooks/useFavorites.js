import useLocalStorage from './useLocalStorage';

/**
 * Custom hook to manage favorited locations.
 * Persistent in localStorage.
 */
export default function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage('ip_favorites', []);

  const addFavorite = (locationData, customName = '') => {
    if (!locationData || !locationData.ip) return;

    setFavorites((prev) => {
      // Check if already in favorites
      const exists = prev.some((fav) => fav.ip === locationData.ip);
      if (exists) return prev;

      const newFavorite = {
        ip: locationData.ip,
        name: customName || `${locationData.city}, ${locationData.region || locationData.country}`,
        city: locationData.city,
        region: locationData.region,
        country: locationData.country,
        postalCode: locationData.postalCode || '',
        timezone: locationData.timezone,
        isp: locationData.isp,
        lat: locationData.lat,
        lng: locationData.lng,
        addedAt: new Date().toISOString(),
      };

      return [newFavorite, ...prev];
    });
  };

  const removeFavorite = (ip) => {
    setFavorites((prev) => prev.filter((fav) => fav.ip !== ip));
  };

  const isFavorite = (ip) => {
    return favorites.some((fav) => fav.ip === ip);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
}
