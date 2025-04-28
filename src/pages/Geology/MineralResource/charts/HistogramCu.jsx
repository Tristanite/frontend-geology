import Plot from "react-plotly.js";
import { fetchCuData } from "../../../../api"; // Import the API function
import { useState, useEffect } from "react";

export default function HistogramCu() {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchCuData().then((res) => {
      setData(res.data);
      setStats(res.stats);
    });
  }, []);

  if (!stats) {
    return <div>Loading...</div>; // ⏳ Don't render Plot until stats is ready
  }

  const mean_cu = stats.mean;

  return (
    <div className="max-w-4xl mx-auto mt-8 bg-white shadow-lg rounded-lg">
      <Plot
        data={[
          {
            x: data,
            type: "histogram",
            marker: { color: "#8884d8" },
            autobinx: false,
            xbins: {
              start: 0,
              end: 1.5,
              size: 0.1,
            },
          },
        ]}
        layout={{
          title: "Cu Histogram",
          bargap: 0.1,
          xaxis: { title: "Cu Grade" },
          yaxis: { title: "Frequency" },
          plot_bgcolor: "#fff",
          paper_bgcolor: "#fff",
          shapes: [
            {
              type: "line",
              x0: mean_cu,
              y0: 0,
              x1: mean_cu,
              y1: 1,
              xref: "x",
              yref: "paper", // "paper" makes y go from 0 to 1 (whole graph height)
              line: {
                color: "red",
                width: 2,
                dash: "solid",
              },
            },
          ],
        }}
        config={{ responsive: true }}
        style={{ width: "100%", height: "425px" }}
      />
    </div>
  );
}
