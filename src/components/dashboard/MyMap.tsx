import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import React, { useState, useEffect } from 'react';

type MyMapProps = {
  address?: string;
  zoom?: number;
}

const geocodeAddress = async (address: string): Promise<[number, number]> => {
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`);
    const data = await response.json();
    if (data.length > 0) {
      const firstItemLat = data[0].lat;
      const firstItemLon = data[0].lon;
      return [firstItemLat, firstItemLon]
    }
    console.log('Address not found')
    return [51.107883, 17.038538]
  } catch (error) {
    console.error('Geocoding error: ', error);
    throw error;
  }
}

const MyMap: React.FC<MyMapProps> = ({ address = 'Wrocław, Poland', zoom = 13 }) => {
  const [position, setPosition] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (address) {
      geocodeAddress(address)
        .then((pos) => {
          setPosition(pos);
          console.log('Position set:', pos); 
        })
        .catch(console.error);
    }
  }, [address]);

  if (!position) {
    return <div>Loading map...</div>;
  }

  return (
    <MapContainer center={position} zoom={zoom} scrollWheelZoom={false} style={{ height: '50vh', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>
          {address}
        </Popup>
      </Marker>
    </MapContainer>
  );
};

export default MyMap;
