import { useState, useEffect } from "react";
import { fetchDBStats } from "../../../../../api"; // Import the API function
import "./DatabaseStats.css";

const DatabaseStats = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchDBStats().then(setData);
  }, []);

 
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Project</th>
          <th>Number of Holes</th>
          <th>Total Meterage (m)</th>
          <th>Number of Samples</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            {" "}
            {/* Use index as the key */}
            <td>{row.category}</td>
            <td>{row.total_holes.toLocaleString()}</td>
            <td>{row.total_meterage.toLocaleString()}</td>
            <td>{row.total_sample.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DatabaseStats;
