import "./DatabaseStats.css";

const DatabaseStats = () => {
  const data = [
    {
      id: 1,
      project: "Historical",
      holes: 168,
      meterage: 71384,
      samples: 24167,
    },
    { id: 2, project: "Infill", holes: 35, meterage: 7373, samples: 2497 },
    { id: 3, project: "Diamond", holes: 35, meterage: 7026, samples: 2506 },
    {
      id: 4,
      project: "Reverse Circulation",
      holes: 331,
      meterage: 20983,
      samples: 7136,
    },
    {
      id: 5,
      project: "Blast Hole",
      holes: 105559,
      meterage: 1451603,
      samples: 114719,
    },
  ];

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Project</th>
          <th>Number of Holes</th>
          <th>Total Meterage (m)</th>
          <th>Number of Samples</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            <td>{row.project}</td>
            <td>{row.holes.toLocaleString()}</td>
            <td>{row.meterage.toLocaleString()}</td>
            <td>{row.samples.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DatabaseStats;
