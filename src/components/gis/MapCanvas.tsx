import { useEffect } from 'react'
import {
  CircleMarker,
  MapContainer,
  Marker,
  Polygon,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from 'react-leaflet'
import L from 'leaflet'
import {
  CATEGORY_META,
  DISTRICT_BOUNDARIES,
  ECO_ZONES,
  JHARKHAND_BOUNDS,
  JHARKHAND_CENTER,
  JHARKHAND_OUTLINE,
  MAJOR_TOWNS,
  MAP_PLACES,
  TILE_LAYERS,
  type MapLayerId,
  type MapPlace,
  type SelectedLocation,
  type TourismCategory,
} from './gisConfig'

function createPlaceIcon(place: MapPlace, emphasize = false) {
  const meta = CATEGORY_META[place.category as keyof typeof CATEGORY_META] || CATEGORY_META['culture'];
  const isInfra = place.category === 'hospital' || place.category === 'emergency'
  return L.divIcon({
    className: 'gis-marker',
    html: `<span class="gis-marker-pin${isInfra ? ' gis-marker-infra' : ''}${emphasize ? ' gis-marker-emphasis' : ''}" style="--marker-color:${meta.color}"><span>${meta.emoji}</span></span>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -30],
  })
}

function createTownIcon(name: string) {
  return L.divIcon({
    className: 'gis-town-label',
    html: `<span class="gis-town-chip">${name}</span>`,
    iconSize: [80, 18],
    iconAnchor: [40, 9],
  })
}

const selectionIcon = L.divIcon({
  className: 'gis-selection-marker',
  html: `<span class="gis-selection-pin">📍</span>`,
  iconSize: [36, 36],
  iconAnchor: [18, 34],
})

function MapEvents({
  selectMode,
  onMapClick,
}: {
  selectMode: boolean
  onMapClick: (lat: number, lng: number) => void
}) {
  useMapEvents({
    click(event) {
      if (!selectMode) return
      onMapClick(event.latlng.lat, event.latlng.lng)
    },
  })
  return null
}

function FlyToPoint({ target }: { target: [number, number] | null }) {
  const map = useMap()

  useEffect(() => {
    if (!target) return
    map.flyTo(target, 11, { duration: 0.85 })
  }, [map, target])

  return null
}

function ZoomController({
  command,
}: {
  command: { type: 'in' | 'out' | 'locate'; id: number } | null
}) {
  const map = useMap()

  useEffect(() => {
    if (!command) return
    if (command.type === 'in') map.zoomIn()
    if (command.type === 'out') map.zoomOut()
    if (command.type === 'locate') {
      map.locate({ setView: true, maxZoom: 12 })
    }
  }, [command, map])

  return null
}

export interface MapCanvasProps {
  activeCategories?: TourismCategory[]
  layer?: MapLayerId
  selectMode?: boolean
  selectedLocation?: SelectedLocation | null
  flyTo?: [number, number] | null
  zoomCommand?: { type: 'in' | 'out' | 'locate'; id: number } | null
  onMapClick?: (lat: number, lng: number) => void
  onPlaceSelect?: (place: MapPlace) => void
  onNavigate?: (href: string) => void
  places?: any[]
}

export function MapCanvas({
  activeCategories = [],
  layer = 'standard',
  selectMode = false,
  selectedLocation = null,
  flyTo = null,
  zoomCommand = null,
  onMapClick = () => {},
  onPlaceSelect = () => {},
  onNavigate,
  places = MAP_PLACES,
}: MapCanvasProps) {
  const tiles = TILE_LAYERS[layer]
  const showInfrastructure = layer === 'infrastructure'
  const showEcoZones = layer === 'eco-zones'

  const visiblePlaces = places.filter((place) => {
    if (place.category === 'hospital' || place.category === 'emergency') {
      return true
    }
    return activeCategories.includes(place.category as TourismCategory)
  })

  return (
    <MapContainer
      center={JHARKHAND_CENTER}
      zoom={8}
      minZoom={7}
      maxZoom={16}
      maxBounds={JHARKHAND_BOUNDS}
      maxBoundsViscosity={0.75}
      zoomControl={false}
      attributionControl={true}
      className={['h-full w-full', selectMode ? 'cursor-crosshair' : ''].join(' ')}
    >
      <TileLayer url={tiles.url} attribution={tiles.attribution} />

      <Polygon
        positions={JHARKHAND_OUTLINE}
        pathOptions={{
          color: '#1a3d2b',
          weight: 1.5,
          fillColor: '#245c3a',
          fillOpacity: 0.04,
          dashArray: '4 6',
        }}
      />

      {DISTRICT_BOUNDARIES.map((district) => (
        <Polygon
          key={district.name}
          positions={district.positions}
          pathOptions={{
            color: '#5a4538',
            weight: 0.8,
            fill: false,
            dashArray: '2 6',
            opacity: 0.35,
          }}
        />
      ))}

      {showEcoZones &&
        ECO_ZONES.map((zone) => (
          <Polygon
            key={zone.name}
            positions={zone.positions}
            pathOptions={{
              color: '#245c3a',
              weight: 1,
              fillColor: '#3d7a55',
              fillOpacity: 0.22,
            }}
          >
            <Popup>{zone.name}</Popup>
          </Polygon>
        ))}

      {visiblePlaces.map((place) => {
        const meta = CATEGORY_META[place.category as keyof typeof CATEGORY_META] || CATEGORY_META['culture'];
        return (
          <Marker
            key={place.id}
            position={[place.lat, place.lng]}
            icon={createPlaceIcon(place, showInfrastructure)}
            eventHandlers={{ click: () => onPlaceSelect(place) }}
          >
            <Popup closeButton={false} className="gis-popup">
              <div className="p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-sm">{meta.emoji}</span>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-stone-500">{meta.label}</span>
                </div>
                <h3 className="font-bold text-stone-900 leading-tight mb-1">{place.name}</h3>
                <div className="text-xs text-stone-500 flex items-center gap-1 mb-3">📍 {place.location}</div>
                
                {place.description && (
                  <p className="text-xs text-stone-600 mb-3 line-clamp-2">{place.description}</p>
                )}
                
                {onNavigate && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onNavigate(`/destination?id=${place.id}`)
                    }}
                    className="w-full bg-[#1a3d2b] hover:bg-[#245c3a] text-white text-xs font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    View Details <span>→</span>
                  </button>
                )}
              </div>
            </Popup>
          </Marker>
        )
      })}

      {MAJOR_TOWNS.map((town) => (
        <Marker
          key={town.name}
          position={[town.lat, town.lng]}
          icon={createTownIcon(town.name)}
          interactive={false}
        />
      ))}

      {selectedLocation && (
        <>
          <Marker
            position={[selectedLocation.lat, selectedLocation.lng]}
            icon={selectionIcon}
          />
          <CircleMarker
            center={[selectedLocation.lat, selectedLocation.lng]}
            radius={18}
            pathOptions={{
              color: '#1a3d2b',
              weight: 1,
              fillColor: '#c4a35a',
              fillOpacity: 0.18,
            }}
          />
        </>
      )}

      <MapEvents selectMode={selectMode} onMapClick={onMapClick} />
      <FlyToPoint target={flyTo} />
      <ZoomController command={zoomCommand} />
    </MapContainer>
  )
}
