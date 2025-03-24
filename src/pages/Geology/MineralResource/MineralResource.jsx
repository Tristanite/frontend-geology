import "./MineralResource.css";
import DatabaseStats from "./Tables/DatabaseStats/DatabaseStats";
import Inventory from "./Tables/Inventory/Inventory";

function MineralResource() {
  return (
    <>
      <div className="mr-items">
        <h1>Mineral Resource Section</h1>
        <section>
          <h2>Database Statistics</h2>
          <DatabaseStats />
          <p>As of December 31, 2024</p>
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
      </div>
    </>
  );
}

export default MineralResource;
