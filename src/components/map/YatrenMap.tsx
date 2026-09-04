import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet's default icon path issues when using Webpack/Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

export interface YatrenMapProps {
  latitude: number | null | undefined;
  longitude: number | null | undefined;
  zoom?: number;
  markers?: Array<{
    lat: number;
    lng: number;
    name: string;
    district?: string;
    category?: string;
  }>;
  onMapClick?: (lat: number, lng: number) => void;
  fallbackOnMissing?: boolean;
  defaultCenter?: [number, number];
}

// Helper component to recenter map when lat/lng change
function MapUpdater({ lat, lng, zoom }: { lat: number, lng: number, zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], zoom);
  }, [lat, lng, zoom, map]);
  return null;
}

// Helper component to handle map clicks
function MapClickHandler({ onMapClick }: { onMapClick?: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      if (onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

export function YatrenMap({ 
  latitude, 
  longitude, 
  zoom = 12, 
  markers = [],
  onMapClick,
  fallbackOnMissing = true,
  defaultCenter = [23.3441, 85.3096] // Default to Ranchi
}: YatrenMapProps) {
  const isMissing = latitude == null || longitude == null || isNaN(latitude) || isNaN(longitude);
  const isOutOfBounds = !isMissing && (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180);

  // Safe bounds check
  if (isMissing && fallbackOnMissing) {
    return (
      <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-stone-100 rounded-lg border border-stone-200">
        <p className="text-stone-500 font-medium">Location coordinates are not available.</p>
      </div>
    );
  }

  // Bounds check for realistic lat/lng
  if (isOutOfBounds && fallbackOnMissing) {
    return (
      <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-stone-100 rounded-lg border border-stone-200">
        <p className="text-stone-500 font-medium text-center px-4">
          Location coordinates are out of bounds.<br/>
          <span className="text-xs text-stone-400">Lat: {latitude}, Lng: {longitude}</span>
        </p>
      </div>
    );
  }

  const displayLat = isMissing || isOutOfBounds ? defaultCenter[0] : latitude;
  const displayLng = isMissing || isOutOfBounds ? defaultCenter[1] : longitude;

  return (
    <div className="w-full h-full rounded-lg overflow-hidden relative z-0 min-h-[300px]">
      <MapContainer 
        center={[displayLat, displayLng]} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%', minHeight: '300px' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater lat={displayLat} lng={displayLng} zoom={zoom} />
        <MapClickHandler onMapClick={onMapClick} />
        
        {/* Render custom markers if provided */}
        {markers.map((m, idx) => (
          <Marker key={idx} position={[m.lat, m.lng]}>
            <Popup>
              <div className="font-sans">
                <h3 className="font-bold text-stone-900">{m.name}</h3>
                {m.district && <p className="text-sm text-stone-600 mb-0.5">{m.district}</p>}
                {m.category && <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">{m.category}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
