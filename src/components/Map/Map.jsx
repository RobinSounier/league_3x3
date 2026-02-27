import React from 'react';
import { MapContainer, TileLayer } from "react-leaflet";
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// ← Fix icône marker
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41],
});
L.Marker.mergeOptions({ icon: DefaultIcon });

const Map = ({ longitude, latitude, zoom, scroll, height, width, children }) => {
    const centerPosition = [latitude, longitude];

    return (
        <MapContainer center={centerPosition} zoom={zoom} scrollWheelZoom={scroll} style={{ height, width }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {children}
        </MapContainer>
    );
};

export default Map;