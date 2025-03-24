import "./Geology.css";

function Geology() {
  return (
    <>
      <div className="geology-items">
        <h1>Geology</h1>
        <ul>
          <li>
            <a href="/geology/grade-control">Grade Control</a>
          </li>
          <li>
            <a href="/geology/mineral-resource">Mineral Resource</a>
          </li>
          <li>
            <a href="/geology/exploration">Exploration</a>
          </li>
          <li>
            <a href="/geology/pit-operations">Pit Operations</a>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Geology;
