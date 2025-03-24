const Inventory = () => {
  const data = [
    {
      id: 1,
      deposit: "Lutopan Pit",
      measured: { tonnage: 239000000, grade: "0.29%" },
      indicated: { tonnage: 18700000, grade: "0.17%" },
      inferred: { tonnage: 63200000, grade: "0.16%" },
      combined: { tonnage: 320900000, grade: "0.26%" },
    },
    {
      id: 2,
      deposit: "Carmen Pit",
      measured: { tonnage: 147800000, grade: "0.29%" },
      indicated: { tonnage: 47100000, grade: "0.32%" },
      inferred: { tonnage: 91700000, grade: "0.26%" },
      combined: { tonnage: 286600000, grade: "0.29%" },
    },
    {
      id: 3,
      deposit: "Total",
      measured: { tonnage: 386800000, grade: "0.29%" },
      indicated: { tonnage: 65800000, grade: "0.28%" },
      inferred: { tonnage: 154900000, grade: "0.22%" },
      combined: { tonnage: 607500000, grade: "0.27%" },
    },
  ];

  const date = new Date("2025-02-28");
  const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th colSpan="9">
              Mineral Resources Inventory as of {formattedDate} at 0.12% Cu
              cut-off
            </th>
          </tr>
        </thead>
        <thead>
          <tr>
            <th rowSpan="2">Deposit</th>
            <th colSpan="2">Measured</th>
            <th colSpan="2">Indicated</th>
            <th colSpan="2">Inferred</th>
            <th colSpan="2">Combined</th>
          </tr>
          <tr>
            <th>Tonnage</th>
            <th>Grade</th>
            <th>Tonnage</th>
            <th>Grade</th>
            <th>Tonnage</th>
            <th>Grade</th>
            <th>Tonnage</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={row.id}
              className={index === data.length - 1 ? "bold-row" : ""}
            >
              <td>{row.deposit}</td>
              <td>{row.measured.tonnage.toLocaleString()}</td>
              <td>{row.measured.grade}</td>
              <td>{row.indicated.tonnage.toLocaleString()}</td>
              <td>{row.indicated.grade}</td>
              <td>{row.inferred.tonnage.toLocaleString()}</td>
              <td>{row.inferred.grade}</td>
              <td>{row.combined.tonnage.toLocaleString()}</td>
              <td>{row.combined.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Inventory;
