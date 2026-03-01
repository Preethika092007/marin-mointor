import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon } from 'react-leaflet';
import L from 'leaflet';
import { useBoatPosition } from '../hooks/useBoatPosition';

// India maritime border polygon (shifted to Bay of Bengal ocean area)
const borderPolygon = [
    [13.03, 80.31],
    [13.08, 80.36],
    [13.08, 80.46],
    [13.03, 80.51],
    [12.93, 80.51],
    [12.88, 80.46],
    [12.88, 80.36],
    [12.93, 80.31]
];

// Live orange boat marker pulsing
const createBoatIcon = () => {
    return L.divIcon({
        className: 'custom-boat-marker',
        html: `
      <div class="relative w-4 h-4">
        <div class="absolute inset-0 bg-orange-koi rounded-full animate-ping opacity-75"></div>
        <div class="absolute inset-0 bg-orange-koi rounded-full border-2 border-white"></div>
      </div>
    `,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
        popupAnchor: [0, -10]
    });
};

const MapView = () => {
    const boat = useBoatPosition();
    const boatIcon = createBoatIcon();

    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-4">
            <div className="glass-card w-full max-w-6xl h-[80vh] rounded-2xl overflow-hidden relative border border-cyan-glow/30 shadow-[0_0_30px_rgba(0,191,255,0.1)] z-10">

                {/* Header Overlay */}
                <div className="absolute top-0 left-0 right-0 z-[400] bg-marine-900/80 backdrop-blur-md border-b border-cyan-glow/20 p-4 flex items-center justify-between pointer-events-none">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                        Live Fisheries Monitor
                    </h2>
                    <div className="flex gap-4 text-sm text-cyan-glow">
                        <span className="bg-cyan-glow/10 px-3 py-1 rounded-full border border-cyan-glow/20">Active Vessels: 1</span>
                        <span className="bg-cyan-glow/10 px-3 py-1 rounded-full border border-cyan-glow/20">Status: Secure</span>
                    </div>
                </div>

                <MapContainer
                    center={[13.00, 80.40]}
                    zoom={11}
                    className="w-full h-full"
                    zoomControl={true}
                    scrollWheelZoom={true} // Mobile pinch-zoom + responsive
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {/* India maritime border polygon */}
                    <Polygon
                        positions={borderPolygon}
                        pathOptions={{ color: '#00BFFF', fillColor: '#00BFFF', fillOpacity: 0.1, weight: 2, dashArray: '5, 10' }}
                    />

                    <Marker position={[boat.lat, boat.lng]} icon={boatIcon}>
                        <Popup className="custom-popup">
                            <div className="text-xs font-semibold whitespace-nowrap">
                                <span className="text-orange-koi">BOAT001</span> | Lat:{boat.lat} | Lon:{boat.lng} | Speed:{boat.speed}kn | Heading:{boat.heading}°
                            </div>
                        </Popup>
                    </Marker>
                </MapContainer>

            </div>
        </div>
    );
};

export default MapView;
