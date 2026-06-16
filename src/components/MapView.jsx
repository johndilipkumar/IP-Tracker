import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useApp } from '../context/AppContext';
import markerIconSvg from '../assets/icon-location.svg';

// Custom Marker Icon styling matching project assets
const customMarkerIcon = L.icon({
  iconUrl: markerIconSvg,
  iconSize: [46, 56],
  iconAnchor: [23, 56],
  popupAnchor: [0, -50],
});

/**
 * Helper component to trigger flyTo center animation on coordinates changes.
 */
function MapRecenter({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    if (lat !== undefined && lng !== undefined) {
      map.flyTo([lat, lng], 13, {
        animate: true,
        duration: 1.5,
      });
    }
  }, [lat, lng, map]);

  return null;
}

/**
 * Renders the Leaflet Map container and dynamic markers.
 */
export default function MapView() {
  const { currentLocation, theme } = useApp();

  if (!currentLocation) {
    return (
      <div className="w-full h-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 border-4 border-indigo-500 dark:border-cyan-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium text-slate-400 dark:text-slate-500">Retrieving Geolocation Map...</span>
        </div>
      </div>
    );
  }

  const { lat, lng, city, region, country, ip } = currentLocation;

  // Use CartoDB premium tile servers (Voayger/DarkMatter)
  const tileUrl =
    theme === 'light'
      ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

  const attribution =
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

  return (
    <div className="w-full h-full relative z-0">
      <MapContainer
        center={[lat, lng]}
        zoom={13}
        zoomControl={false}
        className="w-full h-full"
      >
        <TileLayer
          key={theme} // Force re-render of tiles to shift map visuals on theme toggle
          url={tileUrl}
          attribution={attribution}
        />

        <Marker position={[lat, lng]} icon={customMarkerIcon}>
          <Popup className="custom-leaflet-popup">
            <div className="p-1">
              <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                IP Target
              </h4>
              <p className="font-bold text-sm text-slate-900 mt-0.5 break-all">{ip}</p>
              <p className="text-xs text-slate-600 mt-0.5">
                {city}, {region}, {country}
              </p>
            </div>
          </Popup>
        </Marker>

        <MapRecenter lat={lat} lng={lng} />
        
        {/* Position Zoom controls to bottom right, leaving top clean for cards overlays */}
        <ZoomControl position="bottomright" />
      </MapContainer>
    </div>
  );
}
