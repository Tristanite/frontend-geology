import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { fetchRecentHoles } from "../../../../api"; // Import the API function
import "leaflet/dist/leaflet.css";

export default function MapComponent() {
  const [points, setPoints] = useState([]);

  useEffect(() => {
    fetchRecentHoles()
      .then((response) => {
        if (response?.map) {
          const parsedPoints = response.map
            .map((point) => {
              const match = point.st_astext.match(/POINT\(([^ ]+) ([^ ]+)\)/);
              if (!match) return null;

              return {
                ...point,
                lng: parseFloat(match[1]), // Extract longitude
                lat: parseFloat(match[2]), // Extract latitude
              };
            })
            .filter(Boolean); // Remove null values

          setPoints(parsedPoints);
        }
      })
      .catch((error) => {
        console.error("Error fetching drill hole data:", error);
      });
  }, []);

  return (
    <MapContainer
      center={[10.335564, 123.72813]} // Default center
      zoom={15}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        attribution='&copy; <a href="https://www.esri.com">Esri</a> contributors'
      />
      {points.map((point) => (
        <Marker key={point.hole_id} position={[point.lat, point.lng]}>
          <Popup>
            <strong>{point.hole_id}</strong> <br />
            Depth: {point.max_depth}m <br />
            Category: {point.category} <br />
            Date: {point.date_from}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}