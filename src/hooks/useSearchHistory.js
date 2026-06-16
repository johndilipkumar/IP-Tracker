import useLocalStorage from './useLocalStorage';

/**
 * Custom hook to manage search history list.
 * Supports limits, duplicates filtering, clearing, and JSON export.
 */
export default function useSearchHistory() {
  const [history, setHistory] = useLocalStorage('ip_search_history', []);

  const addSearch = (query) => {
    if (!query) return;
    const trimmed = query.trim();
    if (!trimmed) return;

    setHistory((prev) => {
      // Filter out duplicate case-insensitive matches
      const filtered = prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
      // Return top 20 recent searches
      return [trimmed, ...filtered].slice(0, 20);
    });
  };

  const removeSearch = (query) => {
    setHistory((prev) => prev.filter((item) => item !== query));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const exportHistory = () => {
    try {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(history, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute('href', dataStr);
      downloadAnchorNode.setAttribute('download', `ip_tracker_history_${Date.now()}.json`);
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
    } catch (error) {
      console.error('Error exporting search history:', error);
    }
  };

  return {
    history,
    addSearch,
    removeSearch,
    clearHistory,
    exportHistory,
  };
}
