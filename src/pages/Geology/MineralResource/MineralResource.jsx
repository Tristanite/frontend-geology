import { useEffect, useState } from "react";
import { fetchData, fetchFunction } from "../../../api"; // Import the API function
import DatabaseStats from "./Tables/DatabaseStats";
import Inventory from "./Tables/Inventory";
import GradeTonnage from "./Tables/GradeTonnage";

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
    <div className="h-[calc(100vh-75px)] flex flex-col mx-auto pt-[75px]">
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
        <DatabaseStats />
      </section>
      <section className="mb-6">
        <Inventory />
      </section>
      <section className="mb-6">
        <GradeTonnage />
      </section>
    </div>
  );
}