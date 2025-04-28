import axios from "axios";

const API_BASE_URL = "http://172.16.36.18:8000"; // Backend URL

export const fetchMessage = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/`);
    return response.data.message;
  } catch (error) {
    console.error("Error fetching data:", error);
    return "Error fetching data";
  }
};

// Mineral Resource
export const fetchDBStats = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/get_database_stats`);
    return response.data.data; // ✅ Correctly returning the "data" array
  } catch (error) {
    console.error("Error fetching database stats:", error);
    return []; // Return an empty array on error to prevent crashes
  }
};


export const fetchCuData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/cu_data`);
    return response.data; // ✅ Return the whole response (data and stats)
  } catch (error) {
    console.error("Error fetching database stats:", error);
    return { data: [], stats: null }; // Return empty structure to avoid crash
  }
};


// Exploration
export const fetchRecentHoles = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/recent-holes`);
    return response.data; // Returning the "table" array from the API response
  } catch (error) {
    console.error("Error fetching database stats:", error);
    return []; // Return an empty array on error to prevent crashes
  }
};


// Grade Control
export const fetchGISData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/gis-db`);
    return response.data.data; // ✅ Correctly returning the "data" array
  } catch (error) {
    console.error("Error fetching database stats:", error);
    return []; // Return an empty array on error to prevent crashes
  }
};


export const fetchGCData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/benches`);
    console.log("API Response Data:", response.data); // Check the response data in the console

    // Parse the geom string into a GeoJSON object
    const benchesWithGeoJSON = response.data.benches.map((bench) => {
      const geom = JSON.parse(bench.geom); // Parse the geom string into an object
      return {
        ...bench,
        geom, // Add parsed GeoJSON object
      };
    });

    return benchesWithGeoJSON;
  } catch (error) {
    console.error("Error fetching database stats:", error);
    return []; // Return an empty array on error to prevent crashes
  }
};
