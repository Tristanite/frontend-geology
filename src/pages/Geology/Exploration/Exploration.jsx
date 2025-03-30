import RecentHoles from "./tables/RecentHoles";
import MapComponent from "./maps/MapComponent";

export default function Exploration() {
  return (
    <>
      <div>
        <h1 className="text-3xl font-bold mb-4 mt-8">Exploration</h1>
        <RecentHoles />
        <MapComponent />
      </div>
    </>
  );
}
