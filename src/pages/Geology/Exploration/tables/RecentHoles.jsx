import { fetchRecentHoles } from "../../../../api"; // Import the API function
import { useState, useEffect } from "react";

export default function RecentHoles() {
  const [data, setData] = useState({ table: [] });

  useEffect(() => {
    fetchRecentHoles().then(setData);
  }, []);

  
  return (
    <>
      <div className="mx-auto max-w-5xl my-8 p-4 bg-white rounded-lg shadow-xl">
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          Recent Holes
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="py-2.5">Date</th>
                <th className="py-2.5 px-4">Drill Hole</th>
                <th className="py-2.5 px-4">Project</th>
                <th className="py-2.5 px-4">Max Depth</th>
                <th className="py-2.5 px-4">Location</th>
                <th className="py-2.5 px-4">MPSA</th>
                <th className="py-2.5 px-4">Purchase Order</th>
              </tr>
            </thead>
            <tbody>
              {data.table.map((item, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-gray-100" : "bg-white"
                  } hover:bg-gray-200 transition duration-200`}
                >
                  <td className="py-2 px-4 text-center">
                    {new Date(item.date_to).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </td>
                  <td className="py-2 px-4 text-center">{item.hole_id}</td>
                  <td className="py-2 px-4 text-center">{item.category}</td>
                  <td className="py-2 px-4 text-center">{item.max_depth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}