import { MapContainer, TileLayer, GeoJSON, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { fetchGCData } from "../../../../api";
import { useState, useEffect } from "react";

export default function Composites() {
  const [benches, setBenches] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const data = await fetchGCData();
      setBenches(data);
    };
    getData();
  }, []);

  // Function to determine color based on grade_cu
  const getColor = (grade_cu) => {
    if (grade_cu < 0.12) return "gray";
    if (grade_cu < 0.18) return "yellow";
    if (grade_cu < 0.25) return "orange";
    if (grade_cu < 0.3) return "green";
    if (grade_cu < 0.4) return "blue";
    if (grade_cu < 0.6) return "red";
    return "violet";
  };

  // Function to apply styles dynamically
  const styleFeature = (feature) => ({
    color: getColor(feature.properties.grade_cu),
    weight: 1,
    opacity: 1,
    fillOpacity: 0.6, // Adjust fill opacity for better visibility
  });

  const onEachFeature = (feature, layer) => {
    if (feature.properties) {
      const { compositeid, grade_cu, string } = feature.properties;
      layer.bindPopup(`
        <div>
          <strong>Composite ID:</strong> ${compositeid}<br />
          <strong>Grade Cu:</strong> ${grade_cu}<br />
          <strong>String:</strong> ${string}
        </div>
      `);
    }
  };

  return (
    <MapContainer
      center={[10.335564, 123.72813]}
      zoom={15}
      style={{ height: "500px", width: "100%", zIndex: 1 }}
    >
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        attribution='&copy; <a href="https://www.esri.com">Esri</a> contributors'
      />

      {benches.length > 0 && (
        <GeoJSON
          data={benches.map((bench) => ({
            type: "Feature",
            geometry: bench.geom,
            properties: {
              compositeid: bench.compositeid,
              grade_cu: bench.grade_cu,
              string: bench.string,
            },
          }))}
          style={styleFeature} // Apply dynamic style
          onEachFeature={onEachFeature}
        />
      )}
    </MapContainer>
  );
}
