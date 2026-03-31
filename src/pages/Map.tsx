import { useState, useEffect } from 'react';
import { Menu, Bell, Search, CheckCircle2, AlertTriangle, AlertOctagon, Plus, Minus, Navigation, Phone, X, MapPin, Share2, Crosshair } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { motion, AnimatePresence } from 'motion/react';
import { MapContainer, TileLayer, Marker, useMap, Polyline } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

type MarkerData = {
  id: string;
  type: 'shelter' | 'flood';
  lat: number;
  lng: number;
  title: string;
  subtitle: string;
  details: {
    capacity?: string;
    status: string;
    depth?: string;
  };
};

const markers: MarkerData[] = [
  {
    id: 's1',
    type: 'shelter',
    lat: 8.9493,
    lng: 125.5436,
    title: 'City Sports Hall A',
    subtitle: '1.2 km from your current location',
    details: { capacity: '142/200', status: 'Accessible' }
  },
  {
    id: 's2',
    type: 'shelter',
    lat: 8.9600,
    lng: 125.5300,
    title: 'North High School',
    subtitle: '2.5 km from your current location',
    details: { capacity: '45/150', status: 'Accessible' }
  },
  {
    id: 's3',
    type: 'shelter',
    lat: 8.9550,
    lng: 125.5250,
    title: 'East Elementary',
    subtitle: '3.1 km from your current location',
    details: { capacity: '80/100', status: 'Accessible' }
  },
  {
    id: 's4',
    type: 'shelter',
    lat: 8.9400,
    lng: 125.5500,
    title: 'South Community Center',
    subtitle: '1.8 km from your current location',
    details: { capacity: '190/200', status: 'Full' }
  },
  {
    id: 'f1',
    type: 'flood',
    lat: 8.9300,
    lng: 125.5600,
    title: 'Ampayon Highway',
    subtitle: 'Reported 10 mins ago by City Disaster Office',
    details: { depth: '~1.5 meters (Chest deep)', status: 'Impassable' }
  },
  {
    id: 'f2',
    type: 'flood',
    lat: 8.9550,
    lng: 125.5350,
    title: '5th Avenue',
    subtitle: 'Reported 42 mins ago by Mark Johnson',
    details: { depth: '~0.5 meters (Knee deep)', status: 'Caution' }
  },
  {
    id: 'f3',
    type: 'flood',
    lat: 8.9450,
    lng: 125.5450,
    title: 'Downtown Area',
    subtitle: 'Reported 1 hour ago',
    details: { depth: '~0.15 meters (Ankle deep)', status: 'Passable' }
  },
  {
    id: 'f4',
    type: 'flood',
    lat: 8.9480,
    lng: 125.5400,
    title: 'Rizal Street',
    subtitle: 'Reported 5 mins ago',
    details: { depth: '~1.0 meters (Waist deep)', status: 'Impassable' }
  },
  {
    id: 'f5',
    type: 'flood',
    lat: 8.9520,
    lng: 125.5380,
    title: 'Market Site',
    subtitle: 'Reported 20 mins ago',
    details: { depth: '~0.8 meters (Thigh deep)', status: 'Impassable' }
  },
  {
    id: 'f6',
    type: 'flood',
    lat: 8.9620,
    lng: 125.5280,
    title: 'Bancasi Airport Road',
    subtitle: 'Reported 2 hours ago',
    details: { depth: '~0.3 meters (Calf deep)', status: 'Caution' }
  }
];

const createCustomIcon = (type: 'shelter' | 'flood', isSelected: boolean) => {
  const bgColor = type === 'shelter' ? 'bg-primary' : 'bg-red-500';
  const pingColor = type === 'shelter' ? 'bg-primary/40' : 'bg-red-500/40';
  const iconSvg = type === 'shelter' 
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`;

  const html = `
    <div class="relative flex items-center justify-center w-8 h-8">
      ${isSelected ? `<div class="absolute w-10 h-10 ${pingColor} rounded-full animate-ping"></div>` : ''}
      <div class="relative w-8 h-8 ${bgColor} rounded-full border-2 border-white flex items-center justify-center shadow-lg transition-transform ${isSelected ? 'scale-110' : ''}">
        ${iconSvg}
      </div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'bg-transparent border-none',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

const createClusterCustomIcon = function (cluster: any) {
  return L.divIcon({
    html: `<div class="flex items-center justify-center w-10 h-10 bg-slate-800 border-2 border-primary text-white rounded-full font-bold shadow-lg"><span>${cluster.getChildCount()}</span></div>`,
    className: 'bg-transparent border-none',
    iconSize: L.point(40, 40, true),
  });
};

// Component to handle map interactions like zooming to selected marker
function MapController({ selectedMarker, isNavigating }: { selectedMarker: MarkerData | null, isNavigating: boolean }) {
  const map = useMap();
  
  useEffect(() => {
    if (selectedMarker && !isNavigating) {
      // Offset the center slightly so the marker isn't hidden behind the bottom sheet
      map.flyTo([selectedMarker.lat - 0.005, selectedMarker.lng], 14, {
        animate: true,
        duration: 1.5
      });
    } else if (selectedMarker && isNavigating) {
      // Zoom out slightly to show the route
      const bounds = L.latLngBounds([
        [8.9493, 125.5436], // Current location (mock)
        [selectedMarker.lat, selectedMarker.lng]
      ]);
      map.flyToBounds(bounds, { padding: [50, 50], animate: true, duration: 1.5 });
    }
  }, [selectedMarker, isNavigating, map]);

  return null;
}

// Map Zoom Controls Component
function MapZoomControls() {
  const map = useMap();
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 z-[400] flex flex-col gap-3">
      <div className="flex flex-col rounded-xl overflow-hidden shadow-xl border border-primary/20">
        <button 
          onClick={() => map.setZoom(map.getZoom() + 1)}
          className="flex size-12 items-center justify-center bg-background-dark/90 backdrop-blur-md text-slate-100 hover:bg-primary/20 transition-colors border-b border-primary/10"
        >
          <Plus size={24} />
        </button>
        <button 
          onClick={() => map.setZoom(map.getZoom() - 1)}
          className="flex size-12 items-center justify-center bg-background-dark/90 backdrop-blur-md text-slate-100 hover:bg-primary/20 transition-colors"
        >
          <Minus size={24} />
        </button>
      </div>
      <button 
        onClick={() => map.flyTo([8.9493, 125.5436], 13)}
        className="flex size-12 items-center justify-center rounded-xl bg-primary text-white shadow-xl"
      >
        <Crosshair size={24} />
      </button>
    </div>
  );
}

export default function MapPage() {
  const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'safe' | 'warning' | 'severe'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock current location
  const currentLocation: [number, number] = [8.9493, 125.5436];

  // Generate a simple curved route for simulation
  const getSimulatedRoute = (start: [number, number], end: [number, number]) => {
    const midLat = (start[0] + end[0]) / 2;
    const midLng = (start[1] + end[1]) / 2;
    // Add a slight curve
    return [
      start,
      [midLat + 0.002, midLng - 0.002],
      end
    ] as [number, number][];
  };

  const handleNavigate = () => {
    setIsNavigating(true);
  };

  const closeBottomSheet = () => {
    setSelectedMarker(null);
    setIsNavigating(false);
  };

  const filteredMarkers = markers.filter(marker => {
    // Filter by category
    if (activeFilter === 'safe' && marker.type !== 'shelter') return false;
    if (activeFilter === 'warning' && (marker.type !== 'flood' || marker.details.status === 'Impassable')) return false;
    if (activeFilter === 'severe' && (marker.type !== 'flood' || marker.details.status !== 'Impassable')) return false;
    
    // Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      return marker.title.toLowerCase().includes(query) || marker.subtitle.toLowerCase().includes(query);
    }
    
    return true;
  });

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-slate-800 font-display text-slate-900 dark:text-slate-100">
      
      {/* Top UI Overlay */}
      <div className="absolute top-0 left-0 right-0 z-[500] p-4 space-y-3 pointer-events-none">
        <div className="flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-3">
            <button className="flex size-10 items-center justify-center rounded-lg bg-background-dark/80 backdrop-blur-md border border-primary/20 text-slate-100 shadow-lg">
              <Menu size={24} />
            </button>
          </div>
          <h2 className="text-slate-100 text-lg font-bold leading-tight tracking-tight drop-shadow-md">Live Flood Map</h2>
          <div className="flex items-center gap-2">
            <button className="flex size-10 items-center justify-center rounded-lg bg-background-dark/80 backdrop-blur-md border border-primary/20 text-slate-100 shadow-lg">
              <Bell size={24} />
            </button>
          </div>
        </div>

        <div className="pointer-events-auto">
          <label className="flex flex-col w-full">
            <div className="flex w-full items-stretch rounded-xl h-12 bg-background-dark/90 backdrop-blur-md border border-primary/20 shadow-xl">
              <div className="text-primary flex items-center justify-center pl-4">
                <Search size={20} />
              </div>
              <input 
                className="flex w-full min-w-0 flex-1 border-none bg-transparent text-slate-100 focus:outline-0 focus:ring-0 placeholder:text-slate-400 px-4 text-base font-normal" 
                placeholder="Search location or shelters" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </label>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 pointer-events-auto no-scrollbar">
          <button 
            onClick={() => setActiveFilter(activeFilter === 'safe' ? 'all' : 'safe')}
            className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 backdrop-blur-sm transition-colors ${
              activeFilter === 'safe' 
                ? 'bg-green-500 border border-green-500' 
                : 'bg-green-500/20 border border-green-500/30 hover:bg-green-500/30'
            }`}
          >
            <CheckCircle2 size={16} className={activeFilter === 'safe' ? 'text-white' : 'text-green-400'} />
            <p className={`text-sm font-medium ${activeFilter === 'safe' ? 'text-white' : 'text-green-100'}`}>Safe Zones</p>
          </button>
          
          <button 
            onClick={() => setActiveFilter(activeFilter === 'warning' ? 'all' : 'warning')}
            className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 backdrop-blur-sm transition-colors ${
              activeFilter === 'warning' 
                ? 'bg-yellow-500 border border-yellow-500' 
                : 'bg-yellow-500/20 border border-yellow-500/30 hover:bg-yellow-500/30'
            }`}
          >
            <AlertTriangle size={16} className={activeFilter === 'warning' ? 'text-white' : 'text-yellow-400'} />
            <p className={`text-sm font-medium ${activeFilter === 'warning' ? 'text-white' : 'text-yellow-100'}`}>Warning</p>
          </button>

          <button 
            onClick={() => setActiveFilter(activeFilter === 'severe' ? 'all' : 'severe')}
            className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 backdrop-blur-sm transition-colors ${
              activeFilter === 'severe' 
                ? 'bg-red-500 border border-red-500' 
                : 'bg-red-500/20 border border-red-500/30 hover:bg-red-500/30'
            }`}
          >
            <AlertOctagon size={16} className={activeFilter === 'severe' ? 'text-white' : 'text-red-400'} />
            <p className={`text-sm font-medium ${activeFilter === 'severe' ? 'text-white' : 'text-red-100'}`}>Severe</p>
          </button>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative w-full h-full z-0">
        <MapContainer 
          center={currentLocation} 
          zoom={13} 
          zoomControl={false}
          className="w-full h-full"
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          
          <MapController selectedMarker={selectedMarker} isNavigating={isNavigating} />
          <MapZoomControls />

          {/* Current Location Marker */}
          <Marker 
            position={currentLocation}
            icon={L.divIcon({
              html: `<div class="relative flex items-center justify-center w-6 h-6"><div class="absolute w-6 h-6 bg-blue-500/40 rounded-full animate-ping"></div><div class="relative w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div></div>`,
              className: 'bg-transparent border-none',
              iconSize: [24, 24],
              iconAnchor: [12, 12],
            })}
          />

          {/* Simulated Route */}
          {isNavigating && selectedMarker && (
            <Polyline 
              positions={getSimulatedRoute(currentLocation, [selectedMarker.lat, selectedMarker.lng])}
              color="#3b82f6"
              weight={4}
              dashArray="10, 10"
              className="animate-pulse"
            />
          )}

          <MarkerClusterGroup
            chunkedLoading
            iconCreateFunction={createClusterCustomIcon}
            maxClusterRadius={50}
          >
            {filteredMarkers.map((marker) => (
              <Marker 
                key={marker.id}
                position={[marker.lat, marker.lng]}
                icon={createCustomIcon(marker.type, selectedMarker?.id === marker.id)}
                eventHandlers={{
                  click: () => {
                    setSelectedMarker(marker);
                    setIsNavigating(false);
                  },
                }}
              />
            ))}
          </MarkerClusterGroup>
        </MapContainer>
      </div>

      {/* Animated Bottom Sheet */}
      <AnimatePresence>
        {selectedMarker && (
          <motion.div 
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute bottom-20 left-0 right-0 z-[500] px-4 pb-4 pointer-events-auto"
          >
            <div className={`bg-background-dark/95 backdrop-blur-lg border ${selectedMarker.type === 'shelter' ? 'border-primary/20' : 'border-red-500/20'} rounded-2xl shadow-2xl overflow-hidden`}>
              <div className="w-12 h-1.5 bg-slate-600 rounded-full mx-auto mt-3 mb-4 opacity-50"></div>
              <div className="p-4 pt-0">
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                      selectedMarker.type === 'shelter' 
                        ? 'bg-primary/20 text-primary border-primary/30' 
                        : 'bg-red-500/20 text-red-500 border-red-500/30'
                    }`}>
                      {selectedMarker.type === 'shelter' ? 'Shelter Center' : 'Severe Flood Warning'}
                    </span>
                    <h3 className="text-lg font-bold text-slate-100">{selectedMarker.title}</h3>
                    <p className="text-sm text-slate-400">{selectedMarker.subtitle}</p>
                  </div>
                  <button onClick={closeBottomSheet} className="size-10 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:bg-slate-700 transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className={`bg-slate-800/50 p-3 rounded-xl border ${selectedMarker.type === 'shelter' ? 'border-primary/10' : 'border-red-500/10'}`}>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">
                      {selectedMarker.type === 'shelter' ? 'Capacity' : 'Water Depth'}
                    </p>
                    <p className="text-slate-100 font-semibold">
                      {selectedMarker.type === 'shelter' ? selectedMarker.details.capacity : selectedMarker.details.depth}
                      {selectedMarker.type === 'shelter' && <span className="text-xs font-normal text-slate-400 ml-1">spots left</span>}
                    </p>
                  </div>
                  <div className={`bg-slate-800/50 p-3 rounded-xl border ${selectedMarker.type === 'shelter' ? 'border-primary/10' : 'border-red-500/10'}`}>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Status</p>
                    <p className={`${selectedMarker.type === 'shelter' ? 'text-green-400' : 'text-red-400'} font-semibold flex items-center gap-1`}>
                      <span className={`size-2 ${selectedMarker.type === 'shelter' ? 'bg-green-400' : 'bg-red-400'} rounded-full`}></span>
                      {selectedMarker.details.status}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  {selectedMarker.type === 'shelter' ? (
                    <button 
                      onClick={handleNavigate}
                      className={`flex-1 h-12 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-colors ${
                        isNavigating ? 'bg-green-500 hover:bg-green-600' : 'bg-primary hover:bg-primary/90'
                      }`}
                    >
                      <Navigation size={20} />
                      {isNavigating ? 'Navigating...' : 'Navigate'}
                    </button>
                  ) : (
                    <button className="flex-1 h-12 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-colors bg-red-500 hover:bg-red-600">
                      <AlertOctagon size={20} />
                      View Details
                    </button>
                  )}
                  <button className={`size-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-100 border ${
                    selectedMarker.type === 'shelter' ? 'border-primary/20 hover:bg-slate-700' : 'border-red-500/20 hover:bg-slate-700'
                  } transition-colors`}>
                    {selectedMarker.type === 'shelter' ? <Phone size={20} /> : <Share2 size={20} />}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="z-[500] relative">
        <BottomNav />
      </div>
    </div>
  );
}
