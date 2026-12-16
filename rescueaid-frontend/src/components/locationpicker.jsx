import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default Leaflet marker icons in Vite
const markerIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Detect clicks on the map
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(e) {
      onLocationSelect(e.latlng);
    },
  });

  return null;
}

// Move map when location changes
function MapCenter({ position }) {
  const map = useMap();

  map.setView(position, map.getZoom());

  return null;
}

function LocationPicker({ onLocationSelect }) {
  const [position, setPosition] = useState([9.9312, 76.2673]);

  const updateLocation = (location) => {
    const newPosition = [
      location.lat,
      location.lng,
    ];

    setPosition(newPosition);
    onLocationSelect({
      lat: location.lat,
      lng: location.lng,
    });
  };

  // Get user's current location
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (location) => {
        updateLocation({
          lat: location.coords.latitude,
          lng: location.coords.longitude,
        });
      },
      () => {
        alert("Unable to access your location. Please allow location permission.");
      }
    );
  };

  return (
    <div className="location-picker">

      <MapContainer
        center={position}
        zoom={13}
        style={{ height: "400px", width: "100%" }}
      >

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onLocationSelect={updateLocation} />

        <MapCenter position={position} />

        <Marker
          position={position}
          icon={markerIcon}
          draggable={true}
          eventHandlers={{
            dragend: (e) => {
              updateLocation(e.target.getLatLng());
            },
          }}
        />

      </MapContainer>

      <button
        type="button"
        className="current-location-btn"
        onClick={handleCurrentLocation}
      >
        📍 Use My Current Location
      </button>

      <p className="location-coordinates">
        Selected Location: {position[0].toFixed(6)},{" "}
        {position[1].toFixed(6)}
      </p>

    </div>
  );
}

export default LocationPicker;