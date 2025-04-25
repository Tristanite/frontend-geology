import { useState } from "react";
import Composites from "./maps/Composites";

export default function GradeControl() {
  const benches = Array.from(
    { length: Math.ceil((435 - -75) / 15) + 1 },
    (_, i) => {
      const num = -75 + i * 15;
      const isNegative = num < 0;
      const formatted = Math.abs(num).toString().padStart(3, "0"); // Pad the absolute value
      return isNegative ? `-${formatted}` : formatted; // Add negative sign if necessary
    }
  );

  const [filter, setFilter] = useState("000"); // Set default filter to "000"

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 mt-8">Grade Control</h1>

      <div className="p-4 mx-auto max-w-5xl bg-white rounded-lg shadow-xl">
        {/* Dropdown for filtering */}
        <div className="mb-2">
          <label htmlFor="filter" className="mr-2 font-semibold">
            Bench:
          </label>
          <select
            id="filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="p-2 border rounded-lg"
          >
            {benches.map((bench) => (
              <option key={bench} value={bench}>
                {bench}
              </option>
            ))}
          </select>
        </div>

        <Composites filter={filter} />
      </div>
    </div>
  );
}
