// Cache to prevent redundant lookups
const apiCache = new Map();

// High-fidelity mock locations for popular IPs/domains (used in Demo Mode)
const MOCK_DATABASE = {
  '8.8.8.8': {
    ip: '8.8.8.8',
    city: 'Mountain View',
    region: 'California',
    country: 'US',
    postalCode: '94043',
    timezone: 'UTC -07:00',
    isp: 'Google LLC',
    lat: 37.4223,
    lng: -122.085,
  },
  'google.com': {
    ip: '8.8.8.8',
    city: 'Mountain View',
    region: 'California',
    country: 'US',
    postalCode: '94043',
    timezone: 'UTC -07:00',
    isp: 'Google LLC',
    lat: 37.4223,
    lng: -122.085,
  },
  '1.1.1.1': {
    ip: '1.1.1.1',
    city: 'Sydney',
    region: 'New South Wales',
    country: 'AU',
    postalCode: '2000',
    timezone: 'UTC +10:00',
    isp: 'Cloudflare, Inc.',
    lat: -33.8688,
    lng: 151.2093,
  },
  'cloudflare.com': {
    ip: '1.1.1.1',
    city: 'Sydney',
    region: 'New South Wales',
    country: 'AU',
    postalCode: '2000',
    timezone: 'UTC +10:00',
    isp: 'Cloudflare, Inc.',
    lat: -33.8688,
    lng: 151.2093,
  },
  '140.82.113.3': {
    ip: '140.82.113.3',
    city: 'San Francisco',
    region: 'California',
    country: 'US',
    postalCode: '94107',
    timezone: 'UTC -07:00',
    isp: 'GitHub, Inc. (Microsoft)',
    lat: 37.7749,
    lng: -122.4194,
  },
  'github.com': {
    ip: '140.82.113.3',
    city: 'San Francisco',
    region: 'California',
    country: 'US',
    postalCode: '94107',
    timezone: 'UTC -07:00',
    isp: 'GitHub, Inc. (Microsoft)',
    lat: 37.7749,
    lng: -122.4194,
  },
};

/**
 * Format timezone offset (e.g. "-07:00", "+0530" -> "UTC -07:00", "UTC +05:30")
 * @param {string} offset 
 * @returns {string}
 */
function formatTimezone(offset) {
  if (!offset) return 'UTC +00:00';
  let clean = offset.toString().trim();
  
  // Handle "UTC-07:00" style
  if (clean.startsWith('UTC')) {
    clean = clean.replace('UTC', '').trim();
  }
  
  // Handle offsets without sign
  if (!clean.startsWith('+') && !clean.startsWith('-')) {
    clean = '+' + clean;
  }
  
  // Handle "0530" -> "+05:30"
  if (clean.length === 5 && !clean.includes(':')) {
    return `UTC ${clean.slice(0, 3)}:${clean.slice(3)}`;
  }
  
  // Default structure
  return `UTC ${clean}`;
}

/**
 * Fetch geolocation data for an IP address or domain.
 * Falls back to free lookup and mock data if API key is missing.
 * 
 * @param {string} query - IP Address or Domain. Empty string for client's public IP.
 * @returns {Promise<object>} Geolocation details.
 */
export async function fetchGeolocation(query = '') {
  const apiKey = import.meta.env.VITE_IPIFY_API_KEY;
  const isDemoMode = !apiKey || apiKey === 'your_ipify_api_key_here';
  
  const cacheKey = query.trim().toLowerCase();
  
  // Return cached result if available
  if (apiCache.has(cacheKey)) {
    return apiCache.get(cacheKey);
  }

  // 1. DEMO MODE
  if (isDemoMode) {
    console.warn('IPify API key not found. Running in Demo/Fallback Mode.');
    
    // Check if we have standard mock details for this query
    if (MOCK_DATABASE[cacheKey]) {
      apiCache.set(cacheKey, MOCK_DATABASE[cacheKey]);
      return MOCK_DATABASE[cacheKey];
    }

    try {
      // For general lookup in Demo Mode, use free ipapi.co
      let url = 'https://ipapi.co/json/';
      if (query) {
        // Resolve domain or IP using ipapi.co
        url = `https://ipapi.co/${encodeURIComponent(query)}/json/`;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed free geolocation fetch: status ${response.status}`);
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.reason || 'Invalid query');
      }

      const formatted = {
        ip: data.ip,
        city: data.city || 'Unknown',
        region: data.region || '',
        country: data.country_name || data.country || 'Unknown',
        postalCode: data.postal || 'N/A',
        timezone: formatTimezone(data.utc_offset),
        isp: data.org || 'Local ISP',
        lat: parseFloat(data.latitude) || 0,
        lng: parseFloat(data.longitude) || 0,
        isDemo: true
      };

      apiCache.set(cacheKey, formatted);
      return formatted;
    } catch (error) {
      console.error('Demo Mode free API call failed, using default mock:', error);
      
      // Ultimate fallback if network fails
      const fallback = {
        ip: query || '127.0.0.1',
        city: 'London',
        region: 'England',
        country: 'GB',
        postalCode: 'EC1A 1BB',
        timezone: 'UTC +00:00',
        isp: 'Vercel Edge Network Router',
        lat: 51.5074,
        lng: -0.1278,
        isDemo: true,
        networkError: true
      };
      
      return fallback;
    }
  }

  // 2. PRODUCTION MODE (using IPify)
  try {
    let url = `https://geo.ipify.org/api/v2/country,city?apiKey=${encodeURIComponent(apiKey)}`;
    
    if (query) {
      const isIp = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$|^[a-fA-F0-9:]+$/.test(query);
      if (isIp) {
        url += `&ipAddress=${encodeURIComponent(query)}`;
      } else {
        url += `&domain=${encodeURIComponent(query)}`;
      }
    }

    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 403) {
        throw new Error('Invalid IPify API Key or account subscription exhausted.');
      }
      throw new Error(`API lookup failed with status ${response.status}`);
    }

    const data = await response.json();
    
    const formatted = {
      ip: data.ip,
      city: data.location.city || 'Unknown',
      region: data.location.region || '',
      country: data.location.country || 'Unknown',
      postalCode: data.location.postalCode || 'N/A',
      timezone: formatTimezone(data.location.timezone),
      isp: data.isp || 'N/A',
      lat: parseFloat(data.location.lat) || 0,
      lng: parseFloat(data.location.lng) || 0,
      isDemo: false
    };

    apiCache.set(cacheKey, formatted);
    return formatted;
  } catch (error) {
    console.error('IPify production API fetch failed:', error);
    throw error;
  }
}
