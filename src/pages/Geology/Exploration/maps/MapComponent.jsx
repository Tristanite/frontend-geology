import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { fetchGISData } from "../../../../api";
import "leaflet/dist/leaflet.css";

export default function MapComponent() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchGISData()
      .then((response) => {
        if (Array.isArray(response)) {
          // ✅ Directly check if response is an array
          const parsedData = response.map((point) => ({
            ...point,
            geom: JSON.parse(point.geom), // ✅ Parse `geom`
          }));
          setData(parsedData);
        } else {
          console.error("Unexpected API response format:", response);
          setData([]); // Ensures data is always an array
        }
      })
      .catch((error) => {
        console.error("Error fetching GIS data:", error);
        setData([]);
      });
  }, []);

  return (
    <MapContainer
      center={[10.336, 123.726]} // Default center
      zoom={15}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {data.map((point) => {
        if (!point.geom || !point.geom.coordinates) return null;
        const [lng, lat] = point.geom.coordinates;

        return (
          <Marker key={point.id} position={[lat, lng]}>
            <Popup>{point.test_name}</Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
