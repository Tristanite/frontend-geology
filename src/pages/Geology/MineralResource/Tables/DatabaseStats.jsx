import { useState, useEffect } from "react";
import { fetchDBStats } from "../../../../api"; // Import the API function

const DatabaseStats = () => {
  const today = new Date();
  const options = { year: "numeric", month: "long", day: "numeric" };
  const formattedDate = today.toLocaleDateString("en-US", options);

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchDBStats().then(setData);
  }, []);

 
  return (
    <div className="max-w-2xl mx-auto mt-8 p-4 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl pl-2 font-semibold text-gray-700 mb-2">
        Database Statistics
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="py-2 px-3 text-center">Project</th>
              <th className="py-2 px-3 text-center">Number of Holes</th>
              <th className="py-2 px-3 text-center">Total Meterage (m)</th>
              <th className="py-2 px-3 text-center">Number of Samples</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={index}
                className={`${
                  index % 2 === 0 ? "bg-gray-100" : "bg-white"
                } hover:bg-gray-200 transition duration-200`}
              >
                <td className="py-2 px-2 pl-10">{row.category}</td>
                <td className="py-2 px-2 pr-10 text-right">
                  {row.total_holes.toLocaleString()}
                </td>
                <td className="py-2 px-2 pr-10 text-right">
                  {row.total_meterage.toLocaleString()}
                </td>
                <td className="py-2 px-2 pr-10 text-right">
                  {row.total_sample.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-gray-600 h-1 my-1 text-xs text-center">
        <span className="font-medium">As of {formattedDate}</span>
      </p>
    </div>
  );
};

export default DatabaseStats;
