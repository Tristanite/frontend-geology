import "./MineralResource.css";
import DatabaseStats from "./Tables/DatabaseStats/DatabaseStats";
import Inventory from "./Tables/Inventory/Inventory";
import { useEffect, useState } from "react";
import { fetchData, fetchFunction } from "../../../api"; // Import the API function

function MineralResource() {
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
    <>
      <div className="mr-items">
        <h1>Mineral Resource Section</h1>
        <div>
          <button>Statistics</button>
          <button>Processing</button>
        </div>
        <section>
          <h2>Database Statistics</h2>
          <DatabaseStats />
          <p>As of {formattedDate}</p>
        </section>
        <section>
          <h2>Geological Model</h2>
        </section>
        <section>
          <h2>Block Model Update</h2>
        </section>
        <section>
          <h2>Inventory</h2>
          <Inventory />
        </section>
        <h2>Reconciliation</h2>
        <h2>Performance</h2>
        <p>Test message: {message}</p>
        <button onClick={handleButtonClick}>Get Hacked!</button>
        {testFunction !== null && <p>{testFunction}</p>}
      </div>
    </>
  );
}

export default MineralResource;
