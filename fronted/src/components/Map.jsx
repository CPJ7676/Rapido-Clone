import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const Map = () => {
  const locations = {
    pickup: { lat: 40.7128, lng: -74.0060 }, 
    dropoff: { lat: 40.7580, lng: -73.9855 } 
  };

  const mapContainerStyle = {
    width: '100%',
    height: '500px',
    borderRadius: '12px' 
  };

  const center = {
    lat: (locations.pickup.lat + locations.dropoff.lat) / 2,
    lng: (locations.pickup.lng + locations.dropoff.lng) / 2
  };

  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-md">
      <LoadScript googleMapsApiKey="YOUR_API_KEY_HERE">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={13}
          options={{
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false
          }}
        >
          {/* Pickup Marker */}
          <Marker 
            position={locations.pickup}
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png"
            }}
            label="P"
          />
          
          {/* Dropoff Marker */}
          <Marker 
            position={locations.dropoff}
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png"
            }}
            label="D"
          />
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

export default Map;