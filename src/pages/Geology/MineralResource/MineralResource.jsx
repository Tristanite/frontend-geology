import DatabaseStats from "./tables/DatabaseStats";
import HistogramCu from "./charts/HistogramCu";
import Inventory from "./tables/Inventory";
import GradeTonnage from "./tables/GradeTonnage";

export default function MineralResource() {
  return (
    <div className="flex flex-col mx-auto mt-4">
      <h1 className="text-3xl font-bold mb-4">Mineral Resource Section</h1>
      <div className="mb-6 space-x-4">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
          Statistics
        </button>
        <button className="px-4 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
          Processing
        </button>
      </div>
      <section className="mb-6 flex space-x-4">
        <DatabaseStats />
      </section>
      <section className="mb-6">
        <HistogramCu />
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