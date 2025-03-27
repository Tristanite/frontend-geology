import DatabaseStats from "./Tables/DatabaseStats/DatabaseStats";
import Inventory from "./Tables/Inventory/Inventory";
import { useEffect, useState } from "react";
import { fetchData, fetchFunction } from "../../../api"; // Import the API function

export default function MineralResource() {
  const today = new Date();
  const options = { year: "numeric", month: "long", day: "numeric" };
  const formattedDate = today.toLocaleDateString("en-US", options);

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchData().then(setMessage);
  }, []);

  const [testFunction, setTestFunction] = useState(null);

  const handleButtonClick = async () => {
    const response = await fetchFunction(); // Fetch from /test
    setTestFunction(response); // Update test message
  };

  return (
    <div className="w-[80vw] h-[calc(100vh-75px)] flex flex-col mx-auto pt-[75px]">
      <h1 className="text-3xl font-bold mb-4">Mineral Resource Section</h1>
      <div className="mb-6 space-x-4">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
          Statistics
        </button>
        <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
          Processing
        </button>
      </div>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold">Database Statistics</h2>
        <DatabaseStats />
        <p className="text-gray-600 mt-2">As of {formattedDate}</p>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold">Geological Model</h2>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold">Block Model Update</h2>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold">Inventory</h2>
        <Inventory />
      </section>
      <h2 className="text-2xl font-semibold">Reconciliation</h2>
      <h2 className="text-2xl font-semibold mt-4">Performance</h2>
      <p className="mt-4 text-gray-600">Test message: {message}</p>
      <button
        onClick={handleButtonClick}
        className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
      >
        Get Hacked!
      </button>
      {testFunction !== null && <p className="mt-4">{testFunction}</p>}
    </div>
  );
}